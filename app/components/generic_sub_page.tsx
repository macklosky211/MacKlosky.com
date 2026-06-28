import Image from "next/image";
import { ReadmePreview } from "@/app/components/readme_preview";

type SubPageProps = {
  readme?: {
    link?: string;
    text: string;
  }
  images?: string[];
}

export function SubPage(props: SubPageProps) {
  return (
    <>
      <div className="flex flex-col md:flex-row w-screen h-screen gap-3 p-3">
        {/* Left Section - Readme Section */}
        <div className="flex flex-row flex-1 rounded-xl gap-3">
          {props.readme && <ReadmePreview link={props.readme.link} text={props.readme.text}></ReadmePreview>}
        </div>

        {/* Right Section - Pictures */}
        <div className="flex flex-col flex-1 gap-3 overflow-y-auto items-start">
          {props.images?.map((src, index) => (
            <Image
              key={index}
              src={src}
              alt={`image-${index}`}
              width={0}
              height={0}
              sizes="100vw"
              className="w-auto max-w-full h-auto rounded-sm"
            />
          ))}
        </div>

      </div>
    </>
  );
}
