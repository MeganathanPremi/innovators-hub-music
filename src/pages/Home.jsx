import React, { useContext } from "react";
import { AlbumContextAPI } from "../context/AlbumContext";
import SideBar from "../components/home/SideBar";
import { Outlet } from "react-router-dom";
import CustomAudioPlayer from "react-pro-audio-player";
import "react-pro-audio-player/src/CustomAudioPlayer.css";
import { FaChevronLeft } from "react-icons/fa6";


const Home = () => {
  // let {albums}=useContext(AlbumContextAPI)
  // console.log(albums)  (to chk the wrk ing)

  let {
    songs,
    setSongs,
    isPlaying,
    setIsPlaying,
    currentSongIndex,
    setCurrentSongIndex,
  } = useContext(AlbumContextAPI);

  return (
    <>
      <div className="flex min-h-[calc(100vh-70px)] sticky top-0">
        <SideBar />
        

        <Outlet />
      </div>
      {currentSongIndex !== null && (
        <div className="fixed bottom-0 w-full ">
          <CustomAudioPlayer
          songs={songs}
          isPlaying={isPlaying}
          currentSongIndex={currentSongIndex}
          onPlayPauseChange={setIsPlaying}
          onSongChange={setCurrentSongIndex}
          songUrlKey="songURL"
          songNameKey="songName"
          songThumbnailKey="songThumbnailURL"
          songSingerKey="songSingers"
        />
        </div>

      )}
    </>
  );
};

export default Home;
