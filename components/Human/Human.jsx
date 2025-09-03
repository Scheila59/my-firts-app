import { ReactNode } from "react";
import { Text } from "react-native";

interface HumanProps {
  firstName: string;
  name: string;
  age: number;
  chenapan: string;
  children?: ReactNode;
}

export function Human({
  firstName,
  name,
  age,
  chenapan,
  children,
}: HumanProps) {
  return (
    <>
      <Text style={{ color: "pink" }}>
        Mon prénom est {firstName} , mon nom est {name} et j'ai bien sûr,
        <span> sans équivoque </span> {age} ans même si ce chenapan : {chenapan}{" "}
        ne me crois pas 😁😅 !
      </Text>
      {children}
    </>
  );
}
