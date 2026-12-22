export type CertificateCategory = "Participant" | "Award";

export interface CertificateEntry {
  readonly id: string;
  readonly plateCode: string;
  readonly title: string;
  readonly issuer: string;
  readonly year: string;
  readonly category: CertificateCategory;
  readonly webpSrc: string;
  readonly fallbackSrc: string;
  readonly alt: string;
}

export const CERTIFICATES: readonly CertificateEntry[] = [
  {
    id: "cert-owasp-2026",
    plateCode: "CERT. 01",
    title: "OWASP - Cybersecurity APEX 2026",
    issuer: "OWASP",
    year: "2026",
    category: "Participant",
    webpSrc: "/portfolio/certificates/cert1.webp",
    fallbackSrc: "/portfolio/certificates/cert1.png",
    alt: "Certificate of participation for OWASP - Cybersecurity APEX 2026 issued by OWASP",
  },
  {
    id: "cert-psite-2026",
    plateCode: "CERT. 02",
    title: "PSITE - Cebu ICT Student Congress 2026",
    issuer: "PSIT Central Visayas",
    year: "2026",
    category: "Participant",
    webpSrc: "/portfolio/certificates/cert4.webp",
    fallbackSrc: "/portfolio/certificates/cert4.png",
    alt: "Certificate of participation for PSITE - Cebu ICT Student Congress 2026 issued by PSIT Central Visayas",
  },
  {
    id: "cert-java-2025",
    plateCode: "CERT. 03",
    title: "Java Certification",
    issuer: "CodeChum",
    year: "2025",
    category: "Award",
    webpSrc: "/portfolio/certificates/cert2.webp",
    fallbackSrc: "/portfolio/certificates/cert2.png",
    alt: "Java Certification award issued by CodeChum in 2025",
  },
  {
    id: "cert-c-2025",
    plateCode: "CERT. 04",
    title: "C Certification",
    issuer: "CodeChum",
    year: "2025",
    category: "Award",
    webpSrc: "/portfolio/certificates/cert3.webp",
    fallbackSrc: "/portfolio/certificates/cert3.png",
    alt: "C Certification award issued by CodeChum in 2025",
  },
] as const;
