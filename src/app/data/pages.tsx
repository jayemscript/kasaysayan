// src/app/data/pages.ts
// Content sourced from: "Philippine History 1521–1946" by Jommel P. Tactaquin,
// Head, Research and Documentation Section, Veterans Memorial and Historical Division, PVAO.
// Images: Wikimedia Commons (public domain / CC).

import { EditorialProps } from "@/components/customs/editorial";

export interface PageData extends EditorialProps {
  id: string;
  sectionLabel?: string;
  bgColor?: string;
  bgImage?: string;
  minHeight?: string;
  paddingClass?: string;
  /** "dark" sections get white text; "light" sections get default dark text */
  theme?: "dark" | "light";
}

export const pages: PageData[] = [
  // ── 1. Pre-Colonial Philippines ──────────────────────────────────────────
  {
    id: "pre-colonial",
    sectionLabel: "Before 1521",
    bgColor: "oklch(0.97 0.02 80)",
    theme: "light",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "split-right",
    size: "lg",
    align: "left",
    eyebrow: "Chapter I · Pre-Colonial Philippines",
    meta: { period: "Before 1521", source: "Tactaquin, PVAO" },
    title: "Isles Before\nConquest",
    subtitle: "Barangay, baybayin, and gold",
    description:
      "When the first Spaniards arrived in 1521, they encountered a people already rich in culture — literate, gold-smithing, sea-trading Austronesians whose barangay polities stretched across more than 7,000 islands.",
    body: `<p>The early Filipinos lived in <em>barangays</em> — kinship settlements of thirty to a hundred households governed by a <em>datu</em>. Society was stratified: the noble <em>maginoo</em> at the apex, free <em>timawa</em> warriors, and the <em>alipin</em> (bound laborers) at the base. They farmed wet rice using stone-walled irrigation terraces — the Ifugao rice terraces of Mountain Province attest to a sophisticated agricultural civilization whose ditches stretch nearly half-way around the earth if laid end to end.</p>
<p>Filipinos of this era wrote in <em>Baybayin</em>, an indigenous Brahmic script, on perishable bark and bamboo. The Laguna Copperplate Inscription (900 AD) — the oldest surviving written document in the Philippines — records a legal transaction in Old Malay, Sanskrit, Old Javanese, and Old Tagalog, proving deep integration with the maritime Indosphere. Trade networks linked the archipelago to China, Borneo, Java, and the Arab world long before any European ship was sighted.</p>
<p>Pigafetta, chronicler of the Magellan expedition, recorded in 1521 that the Visayans possessed <em>sorgo, orange, garlic, gourd, lemon, coconut, sugar cane, and many fruits</em> — and that their markets hummed with Chinese porcelain and gold.</p>`,
    image: {
      src: "https://imgs.search.brave.com/21j3lYYVMwhTwedQuBs2xPF1q_TI5u6MoOIQkYjSop0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy8w/LzBlL0JhbmF1ZV9S/aWNlX1RlcnJhY2Vz/X25vcnRoX292ZXJs/b29raW5nXyhCYW5h/dWUsX0lmdWdhbztf/MTEtMjctMjAyMiku/anBn",
      alt: "Banaue Rice Terraces, Ifugao, Philippines",
      caption:
        "Banaue Rice Terraces, Ifugao · testament to pre-colonial engineering",
      aspectRatio: "4/3",
    },
    divider: true,
  },

  // ── 2. Magellan & First Contact ──────────────────────────────────────────
  {
    id: "spanish-contact",
    sectionLabel: "1521",
    bgColor: "oklch(0.15 0.03 240)",
    theme: "dark",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "split-left",
    size: "lg",
    align: "left",
    eyebrow: "Chapter II · First Contact",
    meta: {
      date: "March 17, 1521",
      location: "Homonhon Island, Eastern Samar",
    },
    title: "Magellan\nReaches the\nIslands",
    subtitle: "The earth's circle closes",
    description:
      "On Easter Sunday, March 31, 1521, Ferdinand Magellan planted a cross at Masao, Butuan, and claimed the islands he named Islas de San Lázaro for Spain — setting in motion one of history's most consequential colonial encounters.",
    body: `<p>Ferdinand Magellan's circumnavigation fleet sighted Samar Island on March 16, 1521, and anchored off Suluan Island. The following day they landed on Homonhon Island, now part of Guiuan, Eastern Samar. Magellan established friendly relations with Rajah Humabon of Cebu, who agreed to be baptized a Christian along with hundreds of his subjects.</p>
<p>Magellan moved quickly to assert Spanish suzerainty over neighbouring chieftains. When Datu Zula of Mactan asked for Spanish support against his rival Lapu-Lapu, Magellan saw an opportunity to demonstrate European military power — a calculation that would prove fatal.</p>`,
    image: {
      src: "https://imgs.search.brave.com/BuJSSI4UosrOAZ68N4UQsUtYcvYBes0n82SAKw7s-fA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9mZXJk/aW5hbmQtbWFnZWxs/YW4tcG9ydHJhaXQt/bWFkcmlkLXNwYWlu/LWRlYy10aC1uYXZh/bC1tdXNldW0tMTUy/NzY4Nzc4LmpwZw",
      alt: "Portrait of Ferdinand Magellan",
      caption: "Ferdinand Magellan · c. 1480 – 1521",
      aspectRatio: "3/4",
      priority: true,
    },
    divider: true,
  },

  // ── 3. Battle of Mactan ──────────────────────────────────────────────────
  {
    id: "battle-mactan",
    sectionLabel: "April 27, 1521",
    bgColor: "oklch(0.12 0.04 28)",
    theme: "dark",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "split-right",
    size: "lg",
    align: "left",
    eyebrow: "Chapter III · Resistance",
    meta: { date: "April 27, 1521", location: "Mactan Island, Cebu" },
    title: "Lapu-Lapu\nStands Firm",
    subtitle: "The first Filipino victory",
    description:
      "On the morning of April 27, 1521, Magellan sailed to Mactan to confront the rebellious Datu Lapu-Lapu. In the battle that followed, Magellan was killed by Lapu-Lapu's warriors. His body was never recovered.",
    pullQuote:
      '"During the battle, Magellan was killed. A shrine has been built in Mactan in honor of Lapu-Lapu." — Tactaquin, PVAO',
    body: `<p>Magellan landed at Mactan with roughly forty-nine armored soldiers. Lapu-Lapu commanded over a thousand warriors on familiar ground. The Spanish expected their firearms and armor to decide the battle; instead, the shallow waters prevented their boats from getting close, and Lapu-Lapu's men aimed at the invaders' exposed legs. Magellan was struck down in the surf.</p>
<p>The defeat shattered the illusion of Spanish invincibility. The survivors, now commanded by Juan Sebastián Elcano, abandoned two of their three ships for lack of crew and completed the first circumnavigation of the globe without the man who had conceived it. Lapu-Lapu became the first Filipino to resist European colonization — a resistance celebrated to this day.</p>`,
    image: {
      src: "https://imgs.search.brave.com/l_bW6XhTbUS8zOc9c8UvInZhA63TdgwHE5exM7Jwr2Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2ZmL2Fh/LzRmL2ZmYWE0ZjRi/NWU3MjIzNmNlYzc4/M2M0N2VmZTkzNjlj/LmpwZw",
      alt: "The Battle of Mactan, 1521",
      caption:
        "The Battle of Mactan, April 27, 1521 — Lapu-Lapu defeats Magellan",
      aspectRatio: "4/3",
    },
    divider: true,
  },

  // ── 4. Spanish Colonization ──────────────────────────────────────────────
  {
    id: "spanish-colonial",
    sectionLabel: "1565 – 1898",
    bgColor: "oklch(0.94 0.04 76)",
    theme: "light",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "magazine",
    size: "md",
    align: "left",
    eyebrow: "Chapter IV · Spanish Colonial Rule",
    meta: { period: "1565 – 1898", duration: "333 years" },
    title: "Las Islas Filipinas",
    subtitle: "Three centuries under cross and crown",
    description:
      "In 1565, Miguel López de Legazpi arrived from Nueva España (present-day Mexico) and established the first permanent European settlement in Cebu, beginning 333 years of Spanish colonial rule.",
    body: `<p>Legazpi moved the colonial capital to Manila in 1571, which became the hub of the Manila-Acapulco Galleon Trade — inaugurated in 1565 by the discovery of the eastward Pacific passage by Andrés de Urdaneta. For 250 years, galleons carried Chinese silk, porcelain, and spices eastward to Mexico, and silver back west to Manila, making it one of the world's first global trading cities.</p>
<p>Spanish administration introduced the <em>encomienda</em> system, granting colonizers the right to exact tribute and labor from indigenous communities. The Catholic Church, through its religious orders, supervised conversion, education, and the <em>reducción</em> — resettling scattered barangays into concentrated towns for easier governance and evangelization.</p>
<p>But Filipinos resisted. Dagohoy's Rebellion in Bohol lasted 85 years (1744–1829) — the longest revolt in Philippine history. The Cavite Mutiny of 1872 led to the deportation and execution of Filipino nationalist priests, an act that radicalized a generation and planted the seeds of the Revolution of 1896.</p>`,
    image: {
      src: "https://imgs.search.brave.com/tsv6-Bq0NBtkU_7tsnoSnlhOrgitP0U8QFitcVfujkg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy8x/LzFkL01hbmlsYXN0/cmVldGNhci5qcGc",
      alt: "Intramuros, Manila, 1890s",
      caption: "Intramuros, the walled city of Manila · c. 1890s",
      aspectRatio: "16/7",
    },
    divider: true,
  },

  // ── 5. Propaganda Movement & Rizal ──────────────────────────────────────
  {
    id: "propaganda-rizal",
    sectionLabel: "1872 – 1896",
    bgColor: "oklch(0.13 0.01 260)",
    className: "is-dark-section",
    theme: "dark",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "sidebar",
    size: "md",
    align: "left",
    eyebrow: "Chapter V · The Ilustrado Awakening",
    meta: { period: "1872 – 1896", movement: "Propaganda Movement" },
    title: "The Pen\nand the\nPeople",
    subtitle: "Rizal, del Pilar, and La Solidaridad",
    description:
      "Educated Filipinos studying in Europe — the ilustrados — used journalism and literature to challenge colonial abuses. It took the prestige of Rizal and the political wisdom of Marcelo del Pilar to unite the Filipinos in Spain and coordinate their efforts.",
    pullQuote: '"The youth is the hope of our motherland." — José Rizal',
    body: `<p>José Rizal's twin novels — <em>Noli Me Tangere</em> (1887) and <em>El Filibusterismo</em> (1891) — exposed the hypocrisy of friar power and the brutality of colonial justice, causing widespread unrest in the islands. A rivalry developed between Rizal and Marcelo Hilario del Pilar for leadership of <em>La Solidaridad</em>, the movement's newspaper. The majority of expatriates supported del Pilar; Rizal returned to the Philippines to organize La Liga Filipina.</p>
<p>He was arrested just days after founding the league. Tried for rebellion, sedition, and conspiracy, Rizal was executed by musket fire at Bagumbayan (now Rizal Park, Manila) on December 30, 1896. Before his death he composed <em>Mi último adiós</em> — his final farewell — a poem that has become one of the most celebrated works in Philippine literature. His execution transformed him into the supreme martyr of Filipino nationalism and lit the fuse of armed revolution.</p>`,
    image: {
      src: "https://imgs.search.brave.com/ow0hfxq6BBr8C6PqSqr6SwA8fz0kgH11rl6qR0wJ8J4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9saXZl/LnN0YXRpY2ZsaWNr/ci5jb20vNTA0LzE4/OTA2MzAzNTkyX2Nk/MzI1YWFhNWIuanBn",
      alt: "Portrait of José Rizal",
      caption: "José Rizal · 1861 – 1896",
      aspectRatio: "3/4",
    },
    divider: true,
  },

  // ── 6. Philippine Revolution ─────────────────────────────────────────────
  {
    id: "revolution",
    sectionLabel: "1896 – 1898",
    bgColor: "oklch(0.20 0.06 30)",
    theme: "dark",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "split-left",
    size: "lg",
    align: "left",
    eyebrow: "Chapter VI · The Revolution",
    meta: { date: "August 23–26, 1896", leader: "Andrés Bonifacio" },
    title: "Cry of\nPugad\nLawin",
    subtitle: "The Katipunan rises",
    description:
      "In 1892, Andrés Bonifacio founded the Kataastaasan Kagalanggalang Katipunan ng mga Anak ng Bayan (KKK) — a secret revolutionary society drawing from artisans, farmers, and the urban poor. In August 1896, members tore up their cedulas in open defiance, launching the Philippine Revolution.",
    body: `<p>The exact date and location of the first cry are disputed, but two possibilities have been officially endorsed by the Philippine government: August 26 in Balintawak and later August 23 in Pugad Lawin. Armed conflict spread quickly across Luzon. The Spanish responded with brutal reprisals, including the execution of José Rizal on December 30, 1896, which only intensified recruitment into the Katipunan.</p>
<p>Internal fractures, however, soon threatened the revolution. At the Tejeros Convention of March 1897, Emilio Aguinaldo was elected president of the revolutionary government over Bonifacio, who refused to recognize the result. On May 10, 1897, Bonifacio was executed for treason on Aguinaldo's orders — a shadow that has never fully lifted from the revolution's memory.</p>
<p>By December 1897, a stalemate led to the Pact of Biak-na-Bato: Aguinaldo and his officers accepted exile in Hong Kong in exchange for a Spanish payment of 800,000 Mexican pesos. The revolution was not over — it was only beginning its next chapter.</p>`,
    image: {
      src: "https://imgs.search.brave.com/7tZl_g4J0aFMowVijzdbEm_tbdoKgZ7-VIuV1PueOWE/rs:fit:860:0:0:0/g:ce/aHR0cDovL3BoaWxp/cHBpbmVjdWx0dXJh/bGVkdWNhdGlvbi5j/b20ucGgvd3AtY29u/dGVudC91cGxvYWRz/LzIwMTcvMTAvc2st/Ym9uaWZhY2lvLWFu/ZHJlcy5qcGc",
      alt: "Andrés Bonifacio, founder of the Katipunan",
      caption: "Andrés Bonifacio · 1863 – 1897 · Supremo ng Katipunan",
      aspectRatio: "3/4",
    },
    divider: true,
  },

  // ── 7. Spanish-American War & Philippine Independence ────────────────────
  {
    id: "independence-1898",
    sectionLabel: "1898",
    bgColor: "oklch(0.97 0 0)",
    theme: "light",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "split-right",
    size: "lg",
    align: "left",
    eyebrow: "Chapter VII · Independence Declared",
    meta: { date: "June 12, 1898", location: "Kawit, Cavite" },
    title: "June 12,\n1898",
    subtitle: "The first Asian republic",
    description:
      "On May 1, 1898, Admiral George Dewey's American fleet destroyed the Spanish Navy in Manila Bay. Aguinaldo returned from exile, reorganized the revolutionary forces, and on June 12, 1898, proclaimed Philippine Independence at Kawit, Cavite.",
    body: `<p>Aguinaldo had gone to Singapore after the Pact of Biak-na-Bato, where American consul Spencer Pratt reportedly encouraged him to cooperate with the United States against Spain. Aguinaldo returned to the Philippines aboard a US Navy vessel. By June, revolutionary forces had surrounded Manila by land while the Americans blockaded it by sea.</p>
<p>Independence was declared at Kawit on June 12, 1898 — the first declaration of independence in Asia. A constitutional convention was convened, and the Malolos Constitution was ratified on January 21, 1899. Emilio Aguinaldo was inaugurated as the first president of the Philippine Republic on January 23, 1899. The celebration was short-lived. Spain, defeated, ceded the Philippines to the United States in the Treaty of Paris for $20 million — without consulting the Filipinos.</p>`,
    image: {
      src: "https://imgs.search.brave.com/5nrfGgqCCad4X5T4_3eGxT6RFl_wWwX4n123dUDbfIo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YmlvZ3JhZmlhc3l2/aWRhcy5jb20vYmlv/Z3JhZmlhL2EvZm90/b3MvYWd1aW5hbGRv/X2VtaWxpby5qcGc",
      alt: "Emilio Aguinaldo, first President of the Philippines",
      caption: "Emilio Aguinaldo · First President of the Philippine Republic",
      aspectRatio: "3/4",
    },
    divider: true,
  },

  // ── 8. Philippine-American War ───────────────────────────────────────────
  {
    id: "philippine-american-war",
    sectionLabel: "1899 – 1902",
    bgColor: "oklch(0.16 0.02 220)",
    theme: "dark",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "magazine",
    size: "md",
    align: "left",
    eyebrow: "Chapter VIII · The Philippine-American War",
    meta: { period: "1899 – 1902", theater: "Nationwide guerrilla conflict" },
    title: "A Republic\nUnwanted",
    subtitle: "The war Washington forgot",
    description:
      "Hostilities broke out on February 4, 1899, when two American privates on patrol killed three Filipino soldiers in San Juan. The incident sparked the Philippine-American War — a conflict far more costly in lives than the Spanish-American War that preceded it.",
    body: `<p>Some 126,000 American soldiers were committed to the conflict. 4,234 Americans died; 16,000 Filipino soldiers were killed in combat; and at least 34,000 Filipino civilians perished as a direct result of the war. Historians estimate that as many as 200,000 Filipinos may have died from the cholera epidemic that swept the country in the war's final phase.</p>
<p>Aguinaldo's forces, outgunned in open battle, shifted to guerrilla warfare — a strategy the Americans countered with population control, concentration camps, and the destruction of villages suspected of harboring fighters. The war produced American atrocities at Balangiga, Samar (1901), and Filipino heroism at every turn.</p>
<p>Aguinaldo was captured on March 23, 1901, at Palanan, Isabela, through a daring ruse by General Frederick Funston. He swore allegiance to the United States and called on his remaining forces to surrender. Formal resistance ended, though guerrilla fighting continued in parts of Mindanao for years.</p>`,
    image: {
      src: "https://imgs.search.brave.com/z7Dvw375e3zDAiqbKR1R3KcQETa43SbPw_3D5IOLbYw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNjI5/NDU3NDUzL3Bob3Rv/L3Utcy1zb2xkaWVy/cy1pbi1jb21iYXQt/bmVhci1tYW5pbGEt/ZHVyaW5nLXBoaWxp/cHBpbmUtYW1lcmlj/YW4td2FyLWNpcmNh/LTE5MDAuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPW9Yb0ZF/a2JZZ0diN1p6X1Q4/UlNKMjIzclJUamZ3/dEpvRjhsVVUwdE1u/cDg9",
      alt: "US troops in the Philippines, circa 1899",
      caption: "US troops in the Philippines · c. 1899",
      aspectRatio: "16/7",
    },
    divider: true,
  },

  // ── 9. American Colonial Period ──────────────────────────────────────────
  {
    id: "american-colonial",
    sectionLabel: "1902 – 1935",
    bgColor: "oklch(0.95 0.02 80)",
    theme: "light",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "split-left",
    size: "md",
    align: "left",
    eyebrow: "Chapter IX · American Governance",
    meta: {
      period: "1902 – 1935",
      governor: "Insular Government · Philippine Assembly",
    },
    title: "Benevolent\nAssimilation",
    subtitle: "Education, democracy, and dependency",
    description:
      "The United States established the Insular Government in 1901, introduced a public school system staffed by American teachers called 'Thomasites,' and promised eventual independence — on American terms.",
    body: `<p>The Jones Act of 1916 promised independence when a stable government was established, and established a bicameral legislature with an elected Senate and House. In 1907, popular elections were held for the Philippine Assembly — a significant, if limited, democratic advance. Filipinos gained increasing control over their legislature, judiciary, and civil service — a process known as "Filipinization."</p>
<p>American rule brought improvements in public health, education, transportation, and commerce. English became the medium of instruction in schools, cementing a linguistic legacy that persists today. Yet American rule also suppressed Filipino labor organizing, maintained economic structures that benefited American business interests, and delayed meaningful sovereignty for decades.</p>
<p>The Commonwealth of the Philippines was established on November 15, 1935, with Manuel L. Quezon elected as its first president. It was designed as a ten-year transition to full independence — a plan that World War II would violently interrupt.</p>`,
    image: {
      src: "https://imgs.search.brave.com/Pttrfxw_Y5o5BxjrE94Wc1oK74Em7C2-SYwy0KgEQUE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91c2Eu/aW5xdWlyZXIubmV0/L2ZpbGVzLzIwMjQv/MDgvTWFudWVsLVF1/ZXpvbi5wbmc",
      alt: "Manuel L. Quezon, first President of the Commonwealth of the Philippines",
      caption: "Manuel L. Quezon · First Commonwealth President · 1935",
      aspectRatio: "3/4",
    },
    divider: true,
  },

  // ── 10. World War II & Japanese Occupation ──────────────────────────────
  {
    id: "world-war-ii",
    sectionLabel: "1941 – 1945",
    bgColor: "oklch(0.11 0.02 28)",
    theme: "dark",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "split-right",
    size: "lg",
    align: "left",
    eyebrow: "Chapter X · The Japanese Occupation",
    meta: { period: "1941 – 1945", event: "Pacific War" },
    title: "The Darkest\nYears",
    subtitle: "Bataan, Corregidor, and liberation",
    description:
      "On December 8, 1941, hours after Pearl Harbor, Japan bombed Philippine airfields. Japanese forces occupied Manila on January 2, 1942, inaugurating three years of brutal occupation.",
    body: `<p>General Douglas MacArthur declared Manila an open city and withdrew his forces to the Bataan Peninsula. After months of heroic resistance against overwhelming odds — the famous "Battling Bastards of Bataan" — Bataan fell on April 9, 1942. The survivors were forced on the Death March to Camp O'Donnell, during which thousands of Filipino and American prisoners of war died of exhaustion, disease, and Japanese brutality.</p>
<p>MacArthur escaped to Australia on orders from Washington, famously vowing: "I shall return." Underground resistance — the guerrilla movement — kept fighting throughout the occupation, gathering intelligence for the Allied forces and maintaining Filipino morale.</p>
<p>MacArthur returned to Leyte on October 20, 1944. The Battle of Manila in February 1945 — fought street by street through the historic walled city — was among the most destructive urban battles of the Pacific War. More than 100,000 Filipino civilians perished in Manila alone. The Japanese surrendered on September 2, 1945.</p>`,
    image: {
      src: "https://imgs.search.brave.com/AcrO5rneXE37-NnrUsJMZwxxP2fyg3M_zliYDsb4ZIw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YXJm/YXJlaGlzdG9yeW5l/dHdvcmsuY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI0LzA2/L00tU3VtMjQtTGV5/dGUtMS5qcGc",
      alt: "General Douglas MacArthur wading ashore at Leyte, October 20, 1944",
      caption:
        'MacArthur wades ashore at Leyte · October 20, 1944 · "I have returned"',
      aspectRatio: "4/3",
    },
    divider: true,
  },

  // ── 11. Independence · July 4, 1946 ─────────────────────────────────────
  {
    id: "independence-1946",
    sectionLabel: "July 4, 1946",
    bgColor: "oklch(0.97 0.01 260)",
    theme: "light",
    minHeight: "100vh",
    paddingClass: "px-8 md:px-24 py-32",
    layout: "full",
    size: "xl",
    align: "center",
    eyebrow: "Chapter XI · Independence",
    meta: { date: "July 4, 1946", president: "Manuel A. Roxas" },
    title: "Kalayaan",
    subtitle: "The Republic of the Philippines is born",
    description:
      "On July 4, 1946, the United States formally recognized Philippine independence, declared by the Filipino people. Manuel A. Roxas was inaugurated as the first President of the independent Republic. The long arc of colonial history — 425 years — finally closed.",
    body: `<p>The Treaty of Manila signed on July 4, 1946, established the independent Republic of the Philippines and marked the formal end of American colonial rule. The United States lowered its flag and the Philippine Tricolor was raised at the Luneta (Rizal Park) before a jubilant crowd. Roxas delivered the inaugural address as the first freely elected president of the sovereign republic.</p>
<p>Independence came with strings attached: the Bell Trade Act tied Philippine trade to American preferences, and American military bases remained under the Military Bases Agreement signed the same year. The new republic inherited massive war damage, a shattered economy, and the Huk insurgency in Central Luzon. The struggle for full sovereignty — economic as well as political — would continue for generations.</p>
<p>Yet July 4, 1946 stands as the culmination of a century and a half of Filipino aspiration: from the printing presses of the Propaganda Movement, through the blood of Katipunan warriors, through the death marches and guerrilla resistance of World War II. <em>Mabuhay ang Pilipinas. Mabuhay ang kalayaan.</em></p>`,
    divider: false,
  },
];
