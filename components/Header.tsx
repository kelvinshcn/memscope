export default function Header() {
    return (
        <header className="bg-gray-900 text-white p-4 shadow-md flex justify-between items-center">
            <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight">PyTorch Memory Visualization</h1>
                <span className="px-2 py-0.5 rounded-full bg-gray-700 text-xs text-gray-300">Next.js Port</span>
            </div>
            <nav>
                <a
                    href="https://pytorch.org/blog/understanding-gpu-memory-1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-white transition"
                >
                    Read the Blog Post
                </a>
            </nav>
        </header>
    );
}
