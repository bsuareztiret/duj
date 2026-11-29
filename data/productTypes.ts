
export type TextBlock = {
  type: "text";
  paragraphs: string[];
};

export type ImageBlock = {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
  zoom?: boolean;
};

export type YoutubeBlock = {
  type: "youtube";
  videoId: string;
  caption?: string;
};

export type HighlightBlock = {
  type: "highlight";
  text: string;
};

export type ListGroup = {
  title: string;
  items: string[];
};

export type ListBlock = {
  type: "list";
  title?: string;
  items?: string[];
  groups?: ListGroup[];
};

export type LinkBlock = {
  type: "link";
  label: string;
  url: string;
};

export type ProductBlock =
  | TextBlock
  | ImageBlock
  | YoutubeBlock
  | HighlightBlock
  | ListBlock
  | LinkBlock;

export type Product = {
  slug: string;
  name: string;
  image: string;
  description: string;
  blocks: ProductBlock[];
};
