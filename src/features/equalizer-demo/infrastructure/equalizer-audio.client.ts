import { designBand } from "../domain/design-band.rule";
import type { Band } from "../domain/preset.entity";

const FADE_SECONDS = 0.04;

export interface EqualizerSettings {
  bands: readonly Band[];
  preGainDb: number;
}

interface Chain {
  input: AudioNode;
  output: GainNode;
  nodes: AudioNode[];
}

/**
 * Toca um elemento de áudio pelos filtros do Afino, dentro do navegador.
 * Usa IIRFilterNode com os coeficientes do programa: o BiquadFilterNode ignora a largura das prateleiras.
 * Como no programa, uma troca de ajuste passa de uma cadeia de filtros para outra aos poucos, sem estalo.
 */
export class EqualizerAudio {
  private readonly context = new AudioContext();
  private readonly source: MediaElementAudioSourceNode;
  private readonly analyser: AnalyserNode;
  private readonly spectrum: Float32Array<ArrayBuffer>;
  private current: Chain;
  private waiting: EqualizerSettings | null = null;
  private changing = false;

  constructor(element: HTMLAudioElement, settings: EqualizerSettings) {
    this.source = this.context.createMediaElementSource(element);
    this.analyser = new AnalyserNode(this.context, { fftSize: 1024, smoothingTimeConstant: 0 });
    this.spectrum = new Float32Array(this.analyser.frequencyBinCount);
    this.current = this.createChain(settings, 1);
  }

  /** O navegador só libera o som depois de um clique. */
  resume(): Promise<void> {
    return this.context.resume();
  }

  /** Arrastar um controle pede muitas trocas seguidas: durante uma troca, só o último pedido fica esperando. */
  apply(settings: EqualizerSettings): void {
    if (this.changing) {
      this.waiting = settings;
      return;
    }
    this.changing = true;
    const old = this.current;
    this.current = this.createChain(settings, 0);
    const now = this.context.currentTime;
    this.fade(this.current.output.gain, 0, 1, now);
    this.fade(old.output.gain, 1, 0, now);
    setTimeout(() => {
      this.source.disconnect(old.input);
      for (const node of old.nodes) node.disconnect();
      this.changing = false;
      const next = this.waiting;
      this.waiting = null;
      if (next) this.apply(next);
    }, FADE_SECONDS * 1000 + 20);
  }

  /** A amplitude do grave que está saindo agora, até uns 140 Hz. */
  bassLevel(): number {
    this.analyser.getFloatFrequencyData(this.spectrum);
    return this.spectrum.subarray(1, 4).reduce((sum, db) => sum + 10 ** (db / 20), 0);
  }

  close(): void {
    void this.context.close();
  }

  private createChain({ bands, preGainDb }: EqualizerSettings, level: number): Chain {
    // O volume baixa antes dos filtros, para nada passar do limite no caminho.
    const preGain = new GainNode(this.context, { gain: 10 ** (preGainDb / 20) });
    const filters = bands.map((band) => {
      const { b0, b1, b2, a1, a2 } = designBand(band, this.context.sampleRate);
      return new IIRFilterNode(this.context, { feedforward: [b0, b1, b2], feedback: [1, a1, a2] });
    });
    const output = new GainNode(this.context, { gain: level });
    const nodes = [preGain, ...filters, output];
    nodes.reduce<AudioNode>((from, to) => from.connect(to), this.source);
    output.connect(this.context.destination);
    output.connect(this.analyser);
    return { input: preGain, output, nodes };
  }

  private fade(gain: AudioParam, from: number, to: number, start: number): void {
    gain.setValueAtTime(from, start);
    gain.linearRampToValueAtTime(to, start + FADE_SECONDS);
  }
}
