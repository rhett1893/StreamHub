
import './App.css'
import { useState } from "react";
import { mockStreams } from './data/mockStreams.ts'
import { StreamGrid } from './components/StreamGrid.tsx'
import { SearchBar } from './components/SearchBar.tsx'
import { CategoryFilter } from './components/CategoryFilter.tsx'
import { LiveFilter } from './components/LiveFilter.tsx'
import { SortFilter } from './components/SortFilter.tsx'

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
    <h1>StreamHub</h1>
    <SearchBar search={search} onSearchChange={setSearch}/>
    <CategoryFilter category={category} onCategoryChange={setCategory}/>
    <LiveFilter liveOnly={liveOnly} onLiveOnlyChange={setLiveOnly}/>
    <SortFilter sort={sort} onSortChange={setSort}/>
    <button type="button" onClick={handleReset}>
      Reset Filters
    </button>
    <StreamGrid streams={filteredStreams} />
    <p> {resultString} </p>
    </>
  )
}

export default App
