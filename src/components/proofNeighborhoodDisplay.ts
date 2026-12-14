import type {
  DiscoveryRelationKind,
  DiscoveryRelationLink,
  GraphNodeInfo,
  IndirectPyqLink,
  ProofDiscoveryRelations,
  ProofNeighborhood,
} from '../engine/proofGraph';

export type DiscoveryBadgeTone = 'violet' | 'green' | 'gold';

export interface DiscoveryRelationDisplay {
  label: string;
  tone: DiscoveryBadgeTone;
}

const BARE_EXAM_TITLE_RE = /^(ISI|CMI)\b[^:]*$/i;

export function getDiscoveryRelationCount(neighborhood: ProofNeighborhood): number {
  return (
    neighborhood.discovery.outgoing.length +
    neighborhood.discovery.incoming.length +
    neighborhood.discovery.symmetric.length
  );
}

export function hasDependencyLinks(neighborhood: ProofNeighborhood): boolean {
  return (
    neighborhood.dependsOn.length > 0 ||
    neighborhood.usedBy.length > 0 ||
    neighborhood.indirectPyqs.length > 0
  );
}

export function hasProofNeighborhoodContent(neighborhood: ProofNeighborhood): boolean {
  return hasDependencyLinks(neighborhood) || getDiscoveryRelationCount(neighborhood) > 0;
}

export function getOrderedDiscoveryLinks(
  discovery: ProofDiscoveryRelations
): DiscoveryRelationLink[] {
  return [...discovery.outgoing, ...discovery.incoming, ...discovery.symmetric];
}

export function getDiscoveryRelationDisplay(
  direction: DiscoveryRelationLink['direction'],
  kind: DiscoveryRelationKind
): DiscoveryRelationDisplay {
  if (kind === 'alternativeOf') {
    return { label: 'Alternative approach', tone: 'green' };
  }
  if (kind === 'commonlyConfusedWith') {
    return { label: 'Commonly confused with', tone: 'gold' };
  }
  if (kind === 'appliesTo') {
    return {
      label: direction === 'incoming' ? 'Applies here' : 'Applies to',
      tone: 'violet',
    };
  }
  if (kind === 'motivates') {
    return {
      label: direction === 'incoming' ? 'Motivated by' : 'Motivates',
      tone: 'violet',
    };
  }
  return {
    label: direction === 'incoming' ? 'Generalized by' : 'Generalizes',
    tone: 'violet',
  };
}

export function getNodePyqLabel(node: GraphNodeInfo): string | null {
  return node.pyqLabels[0] || (node.isPyq ? 'Official PYQ' : null);
}

export function getNodeDisplayTitle(node: GraphNodeInfo): string {
  const pyqLabel = getNodePyqLabel(node);
  const trimmedTitle = node.item.title.trim();
  if (pyqLabel && node.pyqTopic && BARE_EXAM_TITLE_RE.test(trimmedTitle)) {
    return node.pyqTopic;
  }
  return node.item.title;
}

export function getDistinctIntermediates(link: IndirectPyqLink): GraphNodeInfo[] {
  const source = link.intermediates.length > 0 ? link.intermediates : [link.via];
  if (source.length <= 1) return source;
  const seen = new Set<string>();
  const unique: GraphNodeInfo[] = [];
  for (const node of source) {
    if (seen.has(node.key)) continue;
    seen.add(node.key);
    unique.push(node);
  }
  return unique;
}

export function formatIndirectPyqAriaLabel(link: IndirectPyqLink): string {
  const displayTitle = getNodeDisplayTitle(link.node);
  const titleText =
    displayTitle === link.node.item.title
      ? link.node.item.title
      : `${link.node.item.title}, ${displayTitle}`;
  const intermediatesText = getDistinctIntermediates(link)
    .map((mid) => `Chapter ${mid.item.chapter} ${mid.item.badge}`)
    .join(' and ');
  return `Downstream PYQ Chapter ${link.node.item.chapter} ${link.node.item.badge} ${titleText} via ${intermediatesText}`;
}

export function formatDiscoveryLinkAriaLabel(link: DiscoveryRelationLink): string {
  const { label } = getDiscoveryRelationDisplay(link.direction, link.kind);
  const displayTitle = getNodeDisplayTitle(link.node);
  const titleText =
    displayTitle === link.node.item.title
      ? link.node.item.title
      : `${link.node.item.title}, ${displayTitle}`;
  return `Optional connection, ${label}: Chapter ${link.node.item.chapter} ${link.node.item.badge} ${titleText}`;
}

export function formatMapJumpButton(neighborhood: ProofNeighborhood): {
  label: string;
  title: string;
} {
  const depCount = neighborhood.dependsOn.length;
  const useCount = neighborhood.usedBy.length;
  const discoveryCount = getDiscoveryRelationCount(neighborhood);

  if (hasDependencyLinks(neighborhood)) {
    const parts = [
      `${depCount} ${depCount === 1 ? 'prerequisite' : 'prerequisites'}`,
      `${useCount} ${useCount === 1 ? 'downstream use' : 'downstream uses'}`,
    ];
    if (discoveryCount > 0) {
      parts.push(
        `${discoveryCount} optional ${discoveryCount === 1 ? 'connection' : 'connections'}`
      );
    }
    return {
      label: `Map (${depCount}→${useCount})`,
      title: `Jump to Dependency Map (${parts.join(', ')})`,
    };
  }

  return {
    label: `Map (${discoveryCount} optional)`,
    title: `Jump to Optional Connections (${discoveryCount} optional ${discoveryCount === 1 ? 'connection' : 'connections'})`,
  };
}
