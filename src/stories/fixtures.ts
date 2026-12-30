import portraitUrl from '../assets/portrait.jpg?url';
import efset2026Url from '../assets/cert-english-ef-set-b2-2026.png?url';
import efset2024Url from '../assets/cert-english-ef-set-b2-2024.png?url';
import claude101Url from '../assets/cert-claude-101-claude-academy-2026.png?url';
import claudePlatform101Url from '../assets/cert-claude-platform-101-claude-academy-2026.png?url';
import claudeCode101Url from '../assets/cert-claude-code-101-claude-academy-2026.png?url';
import claudeBuildAnMcpServerUrl from '../assets/cert-build-an-mcp-server-claude-academy-2026.png?url';
import claudeCodeInActionUrl from '../assets/cert-claude-code-in-action-claude-academy-2026.png?url';
import claudeCoworkUrl from '../assets/cert-introduction-to-claude-cowork-claude-academy-2026.png?url';
import claudeTagUrl from '../assets/cert-introduction-to-claude-tag-claude-academy-2026.png?url';
import reactOneRoadmapUrl from '../assets/cert-react-oneroadmap-2026.png?url';
import javascriptOneRoadmapUrl from '../assets/cert-javascript-oneroadmap-2026.png?url';
import htmlCssUrl from '../assets/cert-html-css-testprovider-2017.jpg?url';
import javascriptUrl from '../assets/cert-javascript-essential-testprovider-2017.jpg?url';
import phpUrl from '../assets/cert-php-starter-testprovider-2017.jpg?url';
import masterComputerScienceUrl from '../assets/diploma-master-computer-science-kharkiv-2021.png?url';
import masterOilGasUrl from '../assets/diploma-master-oil-gas-poltava-2020.png?url';
import bachelorMiningUrl from '../assets/diploma-bachelor-mining-poltava-2019.png?url';
import fiverrUrl from '../assets/logos/fiverr.svg?url';
import auto1Url from '../assets/logos/auto1-group.svg?url';
import intelliceedUrl from '../assets/logos/intelliceed.svg?url';
import brightgroveUrl from '../assets/logos/brightgrove.svg?url';
import alevelUrl from '../assets/logos/a-level.png?url';
import type { HeroPhoto } from '../components/Hero';
import type { DocumentImage, DocumentImages, Logos } from '../lib/documents';

const documentImage = (url: string, width: number, height: number): DocumentImage => ({
  thumb: url,
  full: url,
  width,
  height,
});

export const photo: HeroPhoto = { src: portraitUrl, width: 3200, height: 4800, sources: [] };

export const documents: DocumentImages = {
  efset2026: documentImage(efset2026Url, 1537, 2182),
  efset2024: documentImage(efset2024Url, 1533, 2171),
  claude101: documentImage(claude101Url, 1800, 1318),
  claudePlatform101: documentImage(claudePlatform101Url, 1800, 1318),
  claudeCode101: documentImage(claudeCode101Url, 1800, 1318),
  claudeBuildAnMcpServer: documentImage(claudeBuildAnMcpServerUrl, 1800, 1318),
  claudeCodeInAction: documentImage(claudeCodeInActionUrl, 1800, 1318),
  claudeCowork: documentImage(claudeCoworkUrl, 1800, 1318),
  claudeTag: documentImage(claudeTagUrl, 1800, 1318),
  reactOneRoadmap: documentImage(reactOneRoadmapUrl, 2395, 1633),
  javascriptOneRoadmap: documentImage(javascriptOneRoadmapUrl, 2395, 1633),
  htmlCss: documentImage(htmlCssUrl, 1200, 824),
  javascript: documentImage(javascriptUrl, 1200, 824),
  php: documentImage(phpUrl, 1200, 824),
  masterComputerScience: documentImage(masterComputerScienceUrl, 2958, 2080),
  masterOilGas: documentImage(masterOilGasUrl, 2941, 2070),
  bachelorMining: documentImage(bachelorMiningUrl, 2948, 2073),
};

export const logos: Logos = {
  fiverr: { src: fiverrUrl, width: 400, height: 121 },
  auto1: { src: auto1Url, width: 310, height: 42 },
  intelliceed: { src: intelliceedUrl, width: 160, height: 32 },
  brightgrove: { src: brightgroveUrl, width: 123, height: 24 },
  alevel: { src: alevelUrl, width: 298, height: 99, displayHeight: 36 },
};
