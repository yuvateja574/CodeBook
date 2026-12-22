import {
    Search,
    Menu,
    BookOpen
} from "lucide-react";

export default function Header({
    search,
    setSearch,
    setSidebarOpen,
    sidebarOpen,
    setActivePage,
    setSelectedSubject
}) {
    return (
        <header className="header">

            {!sidebarOpen && (
                <button
                    className="icon-btn"
                    onClick={() => setSidebarOpen(true)}
                    aria-label="Open sidebar"
                >
                    <Menu size={24} />
                </button>
            )}

            <div className="search-box">
                <Search size={20} />

                <input
                    type="text"
                    placeholder="Search programming subjects..."
                    value={search}
                    onChange={e => {
                        setSearch(e.target.value);
                        setSelectedSubject(null);
                        setActivePage("Library");
                    }}
                />
            </div>

            <div className="header-label">
                <BookOpen size={19} />
                Learning Workspace
            </div>

        </header>
    );
}