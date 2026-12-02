import type { Citation } from './types';

/**
 * Sources shown in the evidence/source drawer (S or C key).
 * Verification states recorded 2026-11-13; details in docs/PROJECT_EVIDENCE_AUDIT.md.
 */
export const CITATIONS: readonly Citation[] = [
  {
    id: 'ecaade2023',
    authors: 'Jahandideh, R., Jahandideh, A., Kim, I.',
    title: 'Creating Immersive Virtual Landscapes: A User-Centered Approach to Enhance Depth Perception in Head-Mounted Displays',
    venue: 'eCAADe 41, Digital Design Reconsidered, Vol. 1, p. 149',
    year: '2023',
    url: 'https://doi.org/10.52842/conf.ecaade.2023.1.149',
    doi: '10.52842/conf.ecaade.2023.1.149',
    supports: 'Scene 3, the published VR depth-perception study (60 participants, 264 pairwise judgments; reversal of warm-near/bright-near at high transparency).',
    verification: 'DOI resolves to CumInCAD; title and authors confirmed 2026-11-13.',
  },
  {
    id: 'iss2026',
    authors: 'Jahandideh, R., Jahandideh, A., DiPaola, S.',
    title: 'Reading a Remote Teammate’s Body: A Body-Worn Sensing Interface for Group Coordination in a Distributed Interactive Space',
    venue: 'Companion Proceedings of ACM ISS ’26, Turin, Italy (accepted)',
    year: '2026',
    url: 'https://doi.org/10.1145/3845796.3859311',
    doi: '10.1145/3845796.3859311',
    supports: 'Scene 3, accepted two-study evidence: halo legibility above chance; 3.90 s faster support under the ambient icon; ambient-vs-numeric trade-off.',
    verification: 'Camera-ready manuscript read in full. DOI registered for the proceedings (ISS Companion ’26, Nov 23 to 26 2026) and not yet active on doi.org as of 2026-11-13.',
  },
  {
    id: 'liu-tian-2025',
    authors: 'Liu, X., Tian, R.',
    title: 'MCP-Driven Parametric Modeling: Integrating LLM Agents into Architectural and Landscape Design Workflows',
    venue: 'NeurIPS 2025 Creative AI Track',
    year: '2025',
    url: 'https://proceedings.neurips.cc/paper_files/paper/2025/hash/245a7772c1c6725c1e439d7f789b48c2-Abstract-Creative_AI_Track.html',
    supports: 'Scenes 7, 9, 10, MCP-driven parametric modelling, which Environmental Massing Agents extends toward multi-role critique over deterministic evaluators.',
    verification: 'NeurIPS proceedings page fetched 2026-11-13; title and authors confirmed.',
  },
  {
    id: 'xu-chi2025',
    authors: 'Xu et al.',
    title: 'Productive vs. Reflective (AI role structures in creative work)',
    venue: 'CHI 2025',
    year: '2025',
    url: 'https://doi.org/10.1145/3706598.3713649',
    doi: '10.1145/3706598.3713649',
    supports: 'Scene 9, motivates comparing AI role structures and their effect on designer reasoning.',
    verification: 'DOI resolves to dl.acm.org; publisher blocked automated title confirmation (HTTP 403). Metadata as cited in my application materials, flagged in PROJECT_EVIDENCE_AUDIT.md.',
  },
  {
    id: 'compositional-chi2025',
    authors: 'CHI 2025 authors',
    title: 'Compositional Structures as Substrates for Human-AI Co-creation',
    venue: 'CHI 2025',
    year: '2025',
    url: 'https://doi.org/10.1145/3706598.3713401',
    doi: '10.1145/3706598.3713401',
    supports: 'Scene 9, HCI foundation for representing co-creative state as inspectable structure.',
    verification: 'DOI resolves to dl.acm.org; publisher blocked automated title confirmation (HTTP 403). Flagged in PROJECT_EVIDENCE_AUDIT.md.',
  },
  {
    id: 'earlyarchi-chi2026',
    authors: 'Li et al.',
    title: 'EarlyArchi',
    venue: 'CHI 2026',
    year: '2026',
    url: 'https://doi.org/10.1145/3772318.3791643',
    doi: '10.1145/3772318.3791643',
    supports: 'Scene 9, professional architectural co-design evidence motivating autonomy and dynamic role allocation.',
    verification: 'DOI resolves to dl.acm.org; publisher blocked automated title confirmation (HTTP 403). Flagged in PROJECT_EVIDENCE_AUDIT.md.',
  },
  {
    id: 'energai-2025',
    authors: 'EnergAI authors',
    title: 'EnergAI',
    venue: 'Energies 18(22)',
    year: '2025',
    url: 'https://doi.org/10.3390/en18225921',
    doi: '10.3390/en18225921',
    supports: 'Scene 9, performance simulation moving environmental feedback into early design.',
    verification: 'DOI resolves to mdpi.com; publisher blocked automated title confirmation (HTTP 403). Flagged in PROJECT_EVIDENCE_AUDIT.md.',
  },
  {
    id: 'liu-third-simulation-2020',
    authors: 'Liu, X.',
    title: 'The Third Simulation: Augmented Reality Fluvial Modeling Tool',
    venue: 'Journal of Digital Landscape Architecture 5, pp. 413 to 421',
    year: '2020',
    url: 'https://doi.org/10.14627/537690042',
    doi: '10.14627/537690042',
    supports: 'Step 18: a tangible hydromorphology table linking physical hydraulic simulation with real-time computation.',
    verification: 'First page of the publisher PDF read 2026-11-20 (title, author, volume, pages, DOI confirmed). The DOI resolves through doi.org but is not registered in Crossref.',
  },
  {
    id: 'liu-planting-2024',
    authors: 'Liu, X., Yang, N., Tian, R.',
    title: 'Reinventing Planting Design in Landscape Architecture: A Generative AI Approach',
    venue: 'Journal of Digital Landscape Architecture 9, pp. 202 to 209',
    year: '2024',
    url: 'https://doi.org/10.14627/537752020',
    doi: '10.14627/537752020',
    supports: 'Step 18: GAN-based planting design trained on topography, soil and climate data, prototyped in Grasshopper as the ECO GEN interface.',
    verification: 'First page and text of the publisher PDF read 2026-11-20 (title, authors, volume, pages, DOI and the ECO GEN interface name confirmed). The DOI resolves through doi.org but is not registered in Crossref.',
  },
  {
    id: 'jin-esim2026',
    authors: 'Jin, Y., Zhao, Y., Song, Z., Liu, X., Tian, R.',
    title: 'Agent-Driven Generative Design of Urban Public Spaces via LLM-MCP Integration',
    venue: 'Proceedings of eSim 2026 (IBPSA-Canada), pp. 459 to 466',
    year: '2026',
    url: 'https://publications.ibpsa.org/conference/paper/?id=esim2026_145',
    supports: 'State of the art: agent-driven public-space design with MCP and Rhino/Grasshopper; nine schemes compared.',
    verification: 'Paper page fetched 2026-11-19; title, authors and venue confirmed.',
  },
  {
    id: 'lam-archsim',
    authors: 'Lam, K.',
    title: 'Who Designs: Architectural Agency Negotiating Between Humans and Machines (ArchSim)',
    venue: 'M.Arch thesis, University of British Columbia, DOI 10.14288/1.0452471',
    year: '2026',
    url: 'https://github.com/karllamwn/ArchSim',
    supports: 'State of the art: specialist agents (structural, MEP, cost, code), automatic and manual modes, Karamba3D and Ladybug, a decision rationale log.',
    verification: 'README fetched 2026-11-19. The README does not name a thesis supervisor; the deck does not state one.',
  },
  {
    id: 'text2cad',
    authors: 'Khan, M. S., Sinha, S., Sheikh, T. U., Stricker, D., Ali, S. A., Afzal, M. Z.',
    title: 'Text2CAD: Generating Sequential CAD Designs from Beginner-to-Expert Level Text Prompts',
    venue: 'NeurIPS 2024',
    year: '2024',
    url: 'https://proceedings.neurips.cc/paper_files/paper/2024/hash/0e5b96f97c1813bb75f6c28532c2ecc7-Abstract-Conference.html',
    supports: 'State of the art: text to structured CAD.',
    verification: 'Abstract page fetched 2026-11-19.',
  },
  {
    id: 'aidl',
    authors: 'Jones, B. T., Zhang, Z., Hähnlein, F., Matusik, W., Ahmad, M., Kim, V., Schulz, A.',
    title: 'A Solver-Aided Hierarchical Language for LLM-Driven CAD Design',
    venue: 'Computer Graphics Forum 44(7)',
    year: '2025',
    url: 'https://doi.org/10.1111/cgf.70250',
    doi: '10.1111/cgf.70250',
    supports: 'State of the art: LLM-driven CAD language.',
    verification: 'Confirmed through Crossref 2026-11-19.',
  },
  {
    id: 'mac-siggraph2026',
    authors: 'Liu, Y., Ren, D., Ding, Y., Zheng, J., Deng, F.',
    title: 'Multi-Agent CAD Code Generation',
    venue: 'SIGGRAPH Conference Papers 2026',
    year: '2026',
    url: 'https://doi.org/10.1145/3799902.3811067',
    doi: '10.1145/3799902.3811067',
    supports: 'State of the art: multi-agent CAD code generation.',
    verification: 'Confirmed through Crossref 2026-11-19. The name “CAD-Factory” used in the brief does not appear in the record and is not used.',
  },
  {
    id: 'eplus-agent',
    authors: 'Zhang, L., Ford, V., Chen, Z., Chen, J.',
    title: 'Automatic building energy model development and debugging using large language models agentic workflow',
    venue: 'Energy and Buildings 327, 115116',
    year: '2025',
    url: 'https://doi.org/10.1016/j.enbuild.2024.115116',
    doi: '10.1016/j.enbuild.2024.115116',
    supports: 'State of the art: agents that configure and debug building simulation.',
    verification: 'Confirmed through Crossref 2026-11-19.',
  },
  {
    id: 'gh-vr',
    authors: 'Crolla, K., Sheikh, A. T.',
    title: 'Grasshopper VR: development of an immersive visualisation interface for parametric design workspaces',
    venue: 'Virtual Reality 29(3)',
    year: '2025',
    url: 'https://doi.org/10.1007/s10055-025-01174-5',
    doi: '10.1007/s10055-025-01174-5',
    supports: 'State of the art: bidirectional Grasshopper and VR (direction 3 does not claim the bridge).',
    verification: 'Confirmed through Crossref 2026-11-19.',
  },
  {
    id: 'optimuse',
    authors: 'Zhou, J., Li, R., Tang, J., Tang, T., Li, H., Cui, W., Wu, Y.',
    title: 'Understanding Nonlinear Collaboration between Human and AI Agents: A Co-design Framework for Creative Design (OptiMuse)',
    venue: 'CHI 2024',
    year: '2024',
    url: 'https://doi.org/10.1145/3613904.3642812',
    doi: '10.1145/3613904.3642812',
    supports: 'State of the art: agency and nonlinear iteration in human-AI co-design.',
    verification: 'Publication page fetched 2026-11-19. DOI, title, venue (CHI 2024, pp. 1 to 16) and authors (Zhou, J., Li, R., Tang, J., Tang, T., Li, H., Cui, W., Wu, Y.) confirmed through Crossref 2026-11-20.',
  },
  {
    id: 'moruzzi-chi2024',
    authors: 'Moruzzi, C., Margarido, S.',
    title: 'A User-centered Framework for Human-AI Co-creativity',
    venue: 'CHI 2024 Extended Abstracts',
    year: '2024',
    url: 'https://doi.org/10.1145/3613905.3650929',
    doi: '10.1145/3613905.3650929',
    supports: 'State of the art: user-centred human-AI co-creativity.',
    verification: 'Confirmed through Crossref 2026-11-19.',
  },
  {
    id: 'li-mcp-bem-2026',
    authors: 'Li, H., Zhang, L., Zhou, H., Hong, T.',
    title: 'MCP-enabled agentic AI workflow for building energy modelling: framework and use cases',
    venue: 'Journal of Building Performance Simulation, pp. 1 to 27',
    year: '2026',
    url: 'https://doi.org/10.1080/19401493.2026.2653969',
    doi: '10.1080/19401493.2026.2653969',
    supports: 'PhD directions: MCP already connects agents to building energy modelling; Direction 3 builds on this rather than claiming it.',
    verification: 'Title, authors, venue and year confirmed through Crossref 2026-11-20.',
  },
  {
    id: 'energyplus-mcp-2025',
    authors: 'Li, H., Xu, Y., Hong, T.',
    title: 'EnergyPlus-MCP: A model-context-protocol server for AI-driven building energy modeling',
    venue: 'SoftwareX 32, 102367',
    year: '2025',
    url: 'https://doi.org/10.1016/j.softx.2025.102367',
    doi: '10.1016/j.softx.2025.102367',
    supports: 'PhD directions: an MCP server for EnergyPlus exists; the shared platform would use such tool interfaces, not reinvent them.',
    verification: 'Title, authors, venue and year confirmed through Crossref 2026-11-20.',
  },
  {
    id: 'zhang-agent-schema-2025',
    authors: 'Zhang, L., Fu, X., Li, Y., Chen, J.',
    title: 'Large language model-based agent schema and library for automated building energy analysis and modeling',
    venue: 'Automation in Construction 176, 106244',
    year: '2025',
    url: 'https://doi.org/10.1016/j.autcon.2025.106244',
    doi: '10.1016/j.autcon.2025.106244',
    supports: 'PhD directions: structured agent schemas for building energy analysis; Direction 3 builds on this.',
    verification: 'Title, authors, venue and year confirmed through Crossref 2026-11-20.',
  },
  {
    id: 'maier-chi2026',
    authors: 'Maier, S., Schneider, M., Feuerriegel, S.',
    title: 'Partnering with Generative AI: Experimental Evaluation of Model-Led and Human-Led Interaction in Human-AI Co-Creation',
    venue: 'CHI 2026, pp. 1 to 28',
    year: '2026',
    url: 'https://doi.org/10.1145/3772318.3791185',
    doi: '10.1145/3772318.3791185',
    supports: 'Direction 2: model-led versus human-led interaction has been studied experimentally in general co-creation; Direction 2 grounds it in geometric consequences and performance evidence.',
    verification: 'Title, authors, venue and year confirmed through Crossref 2026-11-20.',
  },
  {
    id: 'req2cad-chi2026',
    authors: 'Jing, Q., Lu, H., Huang, S., Childs, P., Chen, L.',
    title: 'Req2CAD: Bridging Functional Requirements and Parametric CAD Models to Support Conceptual 3D Design',
    venue: 'CHI 2026, pp. 1 to 25',
    year: '2026',
    url: 'https://doi.org/10.1145/3772318.3791949',
    doi: '10.1145/3772318.3791949',
    supports: 'Direction 1: requirements can already be mapped to parametric CAD; Direction 1 adds performance evidence and its validity.',
    verification: 'Title, authors, venue and year confirmed through Crossref 2026-11-20.',
  },
] as const;

const cIndex = new Map(CITATIONS.map((c) => [c.id, c]));

export function cite(id: string): Citation {
  const c = cIndex.get(id);
  if (!c) throw new Error(`Unknown citation id: ${id}`);
  return c;
}

/** Authors split into "Surname, I." parts. */
function authorParts(authors: string): string[] {
  return authors.split(/\.,\s+/).map((a, k, all) => (k < all.length - 1 ? `${a}.` : a.replace(/\.?$/, '.'))).filter(Boolean);
}

/** APA 7 in-text form: Liu (2020) / Liu & Tian (2025) / Khan et al. (2024), as "Surname, Year". */
export function shortCite(id: string): string {
  const c = CITATIONS.find((x) => x.id === id);
  if (!c) return id;
  const s = authorParts(c.authors).map((a) => a.split(',')[0]!.trim());
  const who = s.length === 1 ? s[0] : s.length === 2 ? `${s[0]} & ${s[1]}` : `${s[0]} et al.`;
  return `${who}, ${c.year}`;
}

/** APA 7 parenthetical citation: works in alphabetical order, separated by semicolons. */
export function parenCite(ids: readonly string[], see = false): string {
  const items = [...ids].map(shortCite).sort((a, b) => a.localeCompare(b));
  return `(${see ? 'see ' : ''}${items.join('; ')})`;
}

/** APA 7 reference-list entry, in parts so the source title can be italicised. */
export function apaEntry(id: string): { authors: string; year: string; title: string; venue: string; link?: string; sortKey: string } {
  const c = CITATIONS.find((x) => x.id === id);
  if (!c) return { authors: id, year: '', title: '', venue: '', sortKey: id };
  const parts = authorParts(c.authors);
  const authors = parts.length === 1 ? parts[0]! : parts.length === 2 ? `${parts[0]}, & ${parts[1]}` : `${parts.slice(0, -1).join(', ')}, & ${parts[parts.length - 1]}`;
  const link = c.doi ? `https://doi.org/${c.doi}` : c.url || undefined;
  return { authors, year: c.year, title: c.title.replace(/[.]$/, ''), venue: c.venue, link, sortKey: `${authors} ${c.year}` };
}
