import Giscus from "@giscus/react";

export default function Comments() {
  return (
    <Giscus
      id="comments"
      repo="olddognewflex/OldDogNewFlex.com"
      repoId="R_kgDOO7ZIrA"
      category="Blog Comments"
      categoryId="DIC_kwDOO7ZIrM4C5QWl"
      mapping="pathname"
      strict="0"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="bottom"
      theme="dark"
      lang="en"
      loading="lazy"
    />
  );
}
