import "./Button.css";
//import type { ReactNode, JSX } from "react";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  parentMethod: () => void;
}

// interface ChildrenProps {
//   children: JSX.Element;
// }

// export const ChildrenButton = ({ children }: ChildrenProps) => {
//   return <> {children} </>;
// };

interface ChildrenProps {
  children: ReactNode;
}

export const ColorRed = ({ children }: ChildrenProps) => {
  return <div style={{ color: "red" }}>{children}</div>;
};

export const Button = ({ children, parentMethod }: Props) => {
  return (
    <button className="custom-button" onClick={parentMethod}>
      {children}
    </button>
  );
};
