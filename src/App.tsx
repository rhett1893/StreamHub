
import { useState } from "react";
import { mockStreams } from './data/mockStreams.ts'
import { StreamGrid } from './components/StreamGrid.tsx'
import { SearchBar } from './components/SearchBar.tsx'
import { CategoryFilter } from './components/CategoryFilter.tsx'
import { LiveFilter } from './components/LiveFilter.tsx'
import { SortFilter } from './components/SortFilter.tsx'
import { Header } from './components/Header.tsx'
import { PageContainer } from "./components/PageContainer.tsx"
import { EmptyState } from "./components/EmptyState.tsx";


function App() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [liveOnly, setLiveOnly] = useState(false);
    const [sort, setSort] = useState("Default");
    // handle white space and capitalization 
    const normalizedQuery = search.trim().toLowerCase();

    let filteredStreams = mockStreams.filter((stream) => {
      return stream.title.toLowerCase().includes(normalizedQuery)
    });

    filteredStreams = filteredStreams.filter((stream) => {
      return category === "All" || stream.category === category;
    });

    if(liveOnly) {
      filteredStreams = filteredStreams.filter((stream) => {
            return stream.isLive;
          });
    };

    switch (sort){
      case "Title":
        filteredStreams.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "MostViewers":
        filteredStreams.sort((a, b) => b.viewers - a.viewers);
        break;
      case "FewestViewers":
        filteredStreams.sort((a, b) => a.viewers - b.viewers);
        break
      default:
        break;
    }

    const totalViewers = filteredStreams.reduce((sum, stream) => sum + stream.viewers, 0);
    const resultString = (filteredStreams.length > 0) 
      ? `${filteredStreams.length} Results Found (${totalViewers.toLocaleString()} Total Viewers)` 
      : "No Results Found";

    const handleReset = () => {
        setSearch("");
        setCategory("All");
        setLiveOnly(false);
        setSort("Default");
    };

  return (
    <>
    <Header />
      <main>
        <PageContainer>
        
        
        <h1 className="text-2xl sm:text-2xl font-bold">Welcome to StreamHub, where you can see the all around the world from right where you are.</h1>
        <p className="text-sm text-gray-600 mt-2">We are still figuring out exactly what this will shape up to be, but join us for the the journey!</p>
        

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-4 my-6 border border-emerald-800 bg-emerald-950 text-green-100 rounded-xl px-6 py-4">
          <SearchBar search={search} onSearchChange={setSearch}/>
          <CategoryFilter category={category} onCategoryChange={setCategory}/>
          <SortFilter sort={sort} onSortChange={setSort}/>
          <LiveFilter liveOnly={liveOnly} onLiveOnlyChange={setLiveOnly}/>
          <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-emerald-400 px-4 py-2 text-sm font-medium text-emerald-200 cursor-pointer transition-colors hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
              Reset Filters
          </button>
        </div>
        
        <p> {resultString} </p>
        
        
        {filteredStreams.length > 0 ? (
          <StreamGrid streams={filteredStreams} />
          ) : (
          <EmptyState
              title="No streams found"
              description="Try adjusting your search or clearing your filters to discover more streams."
              onReset={handleReset}
          />
        )}

        </PageContainer>
      </main>
    </>
  )
}

export default App
