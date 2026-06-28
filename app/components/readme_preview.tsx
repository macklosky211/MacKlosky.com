// import { ReactNode } from "react";
import ReactMarkdown from "react-markdown";

export type ReadmePreviewProps = {
  link?: string;
  text: string;
}

export function ReadmePreview(props: ReadmePreviewProps) {
  return (
    <>
      <div className="w-full h-full rounded-xl">
        <div id='ReadmeHeader'
          className="
          w-full h-10 
          bg-primary-white-100 text-primary-blue-500 
          border-primary-blue-800 border-3 rounded-xl rounded-b-none
          px-3 py-0
          flex items-center
          ">
          {props.link &&
            <h3>
              <a href={props.link!}
                className="
                hover:underline
                "
              >
                {props.link}
              </a>
            </h3>
          }
        </div>
        <div className="
          text-primary-white-200 bg-primary-blue-500
          text-wrap wrap-break-word
          border-3 border-primary-blue-800 border-t-0 rounded-xl rounded-t-none
          px-3 pb-2 max-w-full
          prose prose-invert ">
          <ReactMarkdown>
            {props.text}
          </ReactMarkdown>
        </div>
      </div>
    </>
  );
}
