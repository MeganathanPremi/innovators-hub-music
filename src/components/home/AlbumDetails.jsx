import React, { useContext } from "react";
import { useLocation } from "react-router-dom";
import { AlbumContextAPI } from "../../context/AlbumContext";

const AlbumDetails = () => {
  let data = useLocation();
  let {
    state: { album },
  } = data;
  //   console.log(album);

  let {
    songs,
    setSongs,
    isPlaying,
    setIsPlaying,
    currentSongIndex,
    setCurrentSongIndex,
  } = useContext(AlbumContextAPI);

  let handleClick = (index) => {
    setSongs(album.songs);
    setCurrentSongIndex(index);
    if (currentSongIndex === index) {
      setIsPlaying(isPlaying);
    } else {
      setIsPlaying(true);
    }
  };

  const formatDuration = (durationInSeconds) => {
    let minutes = Math.floor(durationInSeconds / 60);
    let seconds = Math.floor(durationInSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`; 
  };

  return (
    <section className="p-4">
      <article className="flex gap-8">
        <aside className="shrink-0">
          <img
            src={album.albumPoster}
            alt=""
            className="h-[320px] rounded-md w-[250px]"
          />
          
        </aside>
        <aside className=" text-3xl ">
          <h2 className="text-blue-900 font-bold">{album.albumTitle}</h2>
          <ul className="mt-4 flex flex-col gap-3 text-lg">
            <li className="flex">
              <span className="w-[160px] text-black">Title :</span>
              <span className="text-black">{album.albumTitle}</span>
            </li>
            <li className="flex">
              <span className="w-[160px] text-black">Tracks:</span>
              <span className="text-black">{album.songs.length}</span>
            </li>
            <li className="flex">
              <span className="w-[160px] text-black">Release Date:</span>
              <span className="text-black">{album.albumReleaseDate}</span>
            </li>
            <li className="flex">
              <span className="w-[160px] text-black">Languages:</span>
              <span className="text-black">{album.albumLanguages}</span>
            </li>
            <li className="flex">
              <span className="w-[160px] text-black shrink-0">
                Description:
              </span>
              <span className="text-black">{album.albumDescription}</span>
            </li>
          </ul>
        </aside>
      </article>

      <main
        className={`bg-blue-300 rounded-lg p-4 mt-4 ${
          currentSongIndex !== null && "mb-[120px]"
        }`}
      >
        <h3 className="text-blue-900 font-bold text-xl">SONGS-LISTS</h3>
        <table className="w-full mt-5 rounded-lg overflow-hidden">
          <thead className="bg-blue-400">
            <tr>
              <th className="py-3 px-2"></th>
              <th className="text-black px-2 py-3 ">TRACK</th>
              <th className="text-black  px-2 py-3">SONG NAME</th>
              <th className="text-black px-2 py-3">SINGERS</th>
              <th className="text-black px-2 py-3">DIRECTORS</th>
              <th className="text-black px-2 py-3">MOOD</th>
              <th className="text-black px-2 py-3">DURATION</th>
            </tr>
          </thead>
          <tbody className="w-full text-black">
            {album.songs.map((songs, index) => {
              return (
                <tr
                  className="border-y-2 hover:border-blue-700 border-blue-500 cursor-pointer"
                  onClick={() => handleClick(index)}
                >
                  <td className="text-center py-2">{index + 1}</td>
                  <td className="text-center py-2 flex">
                    <img
                      src={songs.songThumbnailURL}
                      alt=""
                      className="h-20 w-30  border rounded-lg ml-3 text-center  "
                    />
                  </td>
                  <td className="text-center font-semibold text-lg py-2">
                    {songs.songName}
                  </td>
                  <td className="text-center py-2">{songs.songSingers}</td>
                  <td className="text-center py-2">{songs.songDirector}</td>
                  <td className="text-center py-2">{songs.songMood}</td>
                  <td className="text-center py-2">
                    {formatDuration(songs.songDuration)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </main>
    </section>
  );
};

export default AlbumDetails;
