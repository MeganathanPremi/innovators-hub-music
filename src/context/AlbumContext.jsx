import { collection, getDocs } from "firebase/firestore";
import { createContext, useEffect } from "react";
import { useState } from "react";
import { __DB } from "../backend/FirebaseConfig";

export const AlbumContextAPI = createContext();

let AlbumProvider = (props) => {
  let [albums, setAlbums] = useState([]);
  let [isloading, setIsloading] = useState(false);

  const [songs, setSongs] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(null);

  useEffect(() => {
    let fetchalbums = async () => {
      try {
        setIsloading(true);
        let album_collection = collection(__DB, "album_collection");
        let albumSnapshot = await getDocs(album_collection);
        let albumList = albumSnapshot.docs.map((doc) => doc.data());
        console.log(albumList);
        setAlbums(albumList);
        setAlbums(albumList);
      } catch (error) {
        console.log(error);
      } finally {
        setIsloading(false);
      }
    };
    fetchalbums();
  }, []);

  return (
    <AlbumContextAPI.Provider
      value={{
        albums,
        isloading,
        songs,
        setSongs,
        isPlaying,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex,
      }}
    >
      {props.children}
    </AlbumContextAPI.Provider>
  );
};

export default AlbumProvider;
