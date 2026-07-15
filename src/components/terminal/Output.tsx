interface Props {
  text: string;
}

export default function Output({ text }: Props) {
  return (
    <pre className="whitespace-pre-wrap text-green-400 leading-8">
      {text}
    </pre>
  );
}