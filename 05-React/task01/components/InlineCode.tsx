type InlineCodeProps = {
    children: React.ReactNode;
};

export default function InlineCode({ children}: InlineCodeProps) {
    return <code className="font-mono text-sky-700">{children}</code>;
}