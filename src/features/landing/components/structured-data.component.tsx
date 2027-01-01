import { RELEASE, REPOSITORY_URL } from "@/features/download/constants/release.constant";
import { SITE_DESCRIPTION, SITE_URL } from "@/shared/constants/site.constant";

const DATA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Afino", url: `${SITE_URL}/`, inLanguage: "pt-BR" },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: "Afino",
      description: SITE_DESCRIPTION,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/afino.svg`,
      screenshot: `${SITE_URL}/screens/simple-light.webp`,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Windows 11",
      inLanguage: "pt-BR",
      isAccessibleForFree: true,
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      ...(RELEASE && {
        softwareVersion: RELEASE.version,
        downloadUrl: RELEASE.installerUrl,
        releaseNotes: RELEASE.notesUrl,
        fileSize: RELEASE.downloadSize,
        storageRequirements: RELEASE.installedSize,
        sameAs: REPOSITORY_URL,
      }),
    },
  ],
};

/** Descreve o programa para os buscadores, no formato do schema.org. Só repete o que a página diz. */
export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA).replaceAll("<", "\\u003c") }} />;
}
