import React, { useState } from "react";
import toast from "react-hot-toast";
import Spinner from "../../helpers/Spinner";
import { doc, setDoc } from "firebase/firestore";
import { __DB } from "../../backend/FirebaseConfig";

const AddAlbum = () => {
  let [album, setAlbum] = useState({
    albumTitle: "",
    albumPoster: "",
    albumReleaseDate: "",
    albumLanguages: "",
    albumDescription: "",
  });
  let {
    albumTitle,
    albumPoster,
    albumReleaseDate,
    albumLanguages,
    albumDescription,
  } = album;
  let [loading, setLoading] = useState(false);

  let handleAlbumChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setAlbum({ ...album, [key]: value });
  };

  let handleAlbumPosterChange = (e) => {
    let files = e.target.files[0];
    setAlbum({ ...album, albumPoster: files });
  };

  let initialSongData = {
    songName: "",
    songFile: "",
    songThumbnail: null,
    songSingers: "",
    songMood: "",
    songDirector: "",
  };
  let [songs, setSongs] = useState([initialSongData]);

  let addSongs = () => {
    setSongs([...songs, initialSongData]);
  };

  let removeSongs = (ind) => {
    let newSongs = songs.filter((value, index) => index !== ind);
    setSongs(newSongs);
  };

  let handlesongchange = (e, index) => {
    let value = e.target.value;
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = value;
    setSongs(copy);
  };

  let handlesongfilechange = (e, index) => {
    let file = e.target.files[0];
    let key = e.target.name;
    let copy = [...songs];
    copy[index][key] = file;
    setSongs(copy);
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      let albumPosterData = new FormData();
      albumPosterData.append("file", albumPoster);
      albumPosterData.append("upload_preset", "Innovators Hub Music");
      let posterResponse = await fetch(
        "https://api.cloudinary.com/v1_1/dfcwyrt5l/image/upload",
        {
          method: "POST",
          body: albumPosterData,
        }
      );
      let posterResult = await posterResponse.json();
      let albumId = posterResult.asset_id;
      let albumPosterURL = posterResult.url;
      let albumData = {
        albumId: albumId,
        albumTitle: albumTitle,
        albumReleaseDate: albumReleaseDate,
        albumLanguages: albumLanguages,
        albumDescription: albumDescription,
        albumPoster: albumPosterURL,
      };
      console.log(albumData);
      console.log(posterResult);
      console.log(songs);

      let songData = [];
      await Promise.all(
        songs.map(async (value, index) => {
          let songThumbnailData = new FormData();
          songThumbnailData.append("file", value.songThumbnail);
          songThumbnailData.append("upload_preset", "Innovators Hub Music");
          let songThumbnailResponse = await fetch(
            "https://api.cloudinary.com/v1_1/dfcwyrt5l/image/upload",
            {
              method: "POST",
              body: songThumbnailData,
            }
          );
          let songThumbnailResult = await songThumbnailResponse.json();
          let songThumbnailURL = songThumbnailResult.url;

          let songFileData = new FormData();
          songFileData.append("file", value.songFile);
          songFileData.append("upload_preset", "Innovators Hub Music");
          let FileDataResponse = await fetch(
            "https://api.cloudinary.com/v1_1/dfcwyrt5l/upload",
            {
              method: "POST",
              body: songFileData,
            }
          );
          let songFileResult = await FileDataResponse.json();

          let songFileURL = songFileResult.url;
          let songFileFormat = songFileResult.format;
          let songFileDataBytes = songFileResult.bytes;
          let songFileDataId = songFileResult.asset_id;
          let songFileDataDuration = songFileResult.duration;

          console.log(songThumbnailURL);
          console.log(songFileURL);
          console.log(songFileFormat);
          console.log(songFileDataBytes);
          console.log(songFileDataId);
          console.log(songFileDataDuration);

          let songPayLoad = {
            songId: songFileDataId,
            songName: value.songName,
            songURL: songFileURL,
            songThumbnailURL: songThumbnailURL,
            songFormat: songFileFormat,
            songBytes: songFileDataBytes,
            songDuration: songFileDataDuration,
            songSingers: value.songSingers,
            songMood: value.songMood,
            songDirector: value.songDirector,
          };
          songData.push(songPayLoad);
        })
      );

      let payload = { ...albumData, songs: songData };
      console.log(payload);

      let albumCollection = doc(__DB, "album_collection", albumData.albumId);
      await setDoc(albumCollection, payload);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white w-[100%] flex p-6 justify-center text-white ">
      <article className="min-h-[800px] w-[55%] bg-giggle-500 rounded-xl p-5 bg-blue-500 w-[75%] ">
        <h2 className="text-center text-3xl">ADD ALBUM</h2>
        <form action="" className="mt-3" onSubmit={handleSubmit}>
          <h3 className="text-center text-xl">Album Details</h3>
          <article className="mt-3 flex flex-wrap gap-3">
            <div className="flex flex-col gap-2 w-[48%]  bg-blue-400 rounded-md ">
              <label
                htmlFor="albumTitle"
                className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl "
              >
                Album Title
              </label>
              <input
                type="text"
                id="albumTitle"
                placeholder="enter album title"
                className="outline-none bg-white rounded-lg py-2 px-4 w-[90%] text-black ml-3 mb-3"
                name="albumTitle"
                value={albumTitle}
                onChange={handleAlbumChange}
              />
            </div>
            <div className="flex flex-col gap-2 w-[48%]  bg-blue-400 rounded-md ">
              <label
                htmlFor="albumPoster"
                className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl"
              >
                Album Poster
              </label>
              <input
                type="file"
                id="albumPoster"
                className="outline-none bg-white rounded-lg py-2 px-4 
                w-[90%] text-black ml-3 mb-3 file:bg-blue-400 
                file:rounded-sm file:p-2 file:cursor-pointer file:border-dotted
                file:border file:border-white file:border-3
                 "
                name="albumPoster"
                onChange={handleAlbumPosterChange}
              />
            </div>
            <div className="flex flex-col gap-2 w-[48%]  bg-blue-400 rounded-md ">
              <label
                htmlFor="albumReleaseDate"
                className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl"
              >
                Release Date
              </label>
              <input
                type="date"
                id="albumReleaseDate"
                placeholder="enter release date"
                className="outline-none bg-white rounded-lg py-2 px-4 w-[90%] text-black ml-3 mb-3"
                value={albumReleaseDate}
                name="albumReleaseDate"
                onChange={handleAlbumChange}
              />
            </div>
            <div className="flex flex-col gap-2 w-[48%]  bg-blue-400 rounded-md ">
              <label
                htmlFor="albumLanguages"
                className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl "
              >
                Languages
              </label>
              <input
                type="text"
                id="languages"
                placeholder="enter languages"
                className="outline-none bg-white rounded-lg py-2 px-4 w-[90%] text-black ml-3 mb-3"
                value={albumLanguages}
                name="albumLanguages"
                onChange={handleAlbumChange}
              />
            </div>
            <div className="flex flex-col gap-2 w-[98%]  bg-blue-400 rounded-md ">
              <label
                htmlFor="albumDescription"
                className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl"
              >
                Album Description
              </label>
              <textarea
                id="albumDescription"
                placeholder="enter album description"
                className="outline-none bg-white rounded-lg py-2 px-4 w-[95%] ml-3 mb-3 text-black"
                value={albumDescription}
                name="albumDescription"
                onChange={handleAlbumChange}
              />
            </div>
          </article>
          <h3 className="mt-3 text-2xl font-semibold">SONG DETAILS</h3>
          <article className="mt-3 flex flex-col gap-4">
            {songs.map((values, index) => {
              return (
                <section className="bg-blue-200 rounded-lg p-4" key={index}>
                  <h4 className="text-center text-bold text-xl">
                    SONGS {index + 1}
                  </h4>
                  <main className="flex flex-wrap gap-3 mt-3">
                    <div className="flex flex-col gap-2 w-[32%]  bg-blue-400 rounded-md ">
                      <label
                        htmlFor="songName"
                        className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl "
                      >
                        Song Name
                      </label>
                      <input
                        type="text"
                        id="songName"
                        placeholder="enter song name"
                        className="outline-none bg-white rounded-lg py-2 px-4 w-[90%] text-black ml-3 mb-3"
                        value={values.songName}
                        name="songName"
                        onChange={(e) => handlesongchange(e, index)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]  bg-blue-400 rounded-md ">
                      <label
                        htmlFor="songFile"
                        className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl "
                      >
                        Song File
                      </label>
                      <input
                        type="file"
                        id="songFile"
                        className="outline-none bg-white rounded-lg py-1 px-4 
                        w-[90%] text-black ml-3 mb-3 file:bg-blue-400 
                        file:rounded-sm file:p-2 file:cursor-pointer file:border-dotted
                        file:border file:border-white file:border-3 "
                        name="songFile"
                        onChange={(e) => handlesongfilechange(e, index)}
                      />
                    </div>
                    {/* <div className="flex flex-col gap-2 w-[32%]  bg-blue-400 rounded-md py-2 ">
                      <label
                        htmlFor="songThumbnail"
                        className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl "
                      >
                        Song Thumbnail
                      </label>
                      <input
                        type="text"
                        id="songThumbnail"
                        placeholder="enter song thumbnail"
                        className="outline-none bg-white rounded-lg py-2 px-4 w-[90%] text-black ml-3 mb-3"
                        value={values.songThumbnail}
                        name="songThumbnail"
                        onChange={(e)=>handlesongchange (e.index)}
                        
                      />
                    </div> */}
                    <div className="flex flex-col gap-2 w-[32%]  bg-blue-400 rounded-md ">
                      <label
                        htmlFor="songThumbnail"
                        className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl "
                      >
                        Song Thumbnail
                      </label>
                      <input
                        type="file"
                        id="songThumbnail"
                        className="outline-none bg-white rounded-lg py-1 px-4 
                        w-[90%] text-black ml-3 mb-3 file:bg-blue-400 
                        file:rounded-sm file:p-2 file:cursor-pointer file:border-dotted
                        file:border file:border-white file:border-3 "
                        name="songThumbnail"
                        onChange={(e) => handlesongfilechange(e, index)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]  bg-blue-400 rounded-md ">
                      <label
                        htmlFor="songSingers"
                        className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl "
                      >
                        Singers
                      </label>
                      <input
                        type="text"
                        id="songSingers"
                        placeholder="enter song singers"
                        className="outline-none bg-white rounded-lg py-2 px-4 w-[90%] text-black ml-3 mb-3"
                        value={values.songSingers}
                        name="songSingers"
                        onChange={(e) => handlesongchange(e, index)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]  bg-blue-400 rounded-md ">
                      <label
                        htmlFor="songMood"
                        className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl "
                      >
                        Song Mood
                      </label>
                      <input
                        type="text"
                        id="songMood"
                        placeholder="enter song mood"
                        className="outline-none bg-white rounded-lg py-2 px-4 w-[90%] text-black ml-3 mb-3"
                        value={values.songMood}
                        name="songMood"
                        onChange={(e) => handlesongchange(e, index)}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-[32%]  bg-blue-400 rounded-md ">
                      <label
                        htmlFor="songDirector"
                        className="block text-20px bg-blue-400 rounded-lg ml-4 text-xl "
                      >
                        Director
                      </label>
                      <input
                        type="text"
                        id="songDirector"
                        placeholder="enter song director"
                        className="outline-none bg-white rounded-lg py-2 px-4 w-[90%] text-black ml-3 mb-3"
                        value={values.songDirector}
                        name="songDirector"
                        onChange={(e) => handlesongchange(e, index)}
                      />
                    </div>
                    {/* button */}
                    <div className="flex justify-between w-[100%]">
                      <div>
                        {songs.length - 1 === index && (
                          <input
                            type="button"
                            value="ADD SONG"
                            className="py-2 px-10 bg-green-400 cursor-pointer rounded-lg hover:bg-green-600"
                            onClick={addSongs}
                          />
                        )}
                      </div>
                      <div>
                        {songs.length > 1 && (
                          <input
                            type="button"
                            value="REMOVE SONG"
                            className="py-2 px-10 bg-red-400 cursor-pointer rounded-lg hover:bg-red-600"
                            onClick={() => removeSongs(index)}
                          />
                        )}
                      </div>
                    </div>
                  </main>
                </section>
              );
            })}
          </article>
          <button className="w-[95%] py-2 cursor-pointer rounded-lg mt-3 bg-blue-300 pt-4 pb-4 ml-4 text-blue-900 font-bold">
            UPLOAD ALBUM
          </button>
        </form>
      </article>
      {loading && <Spinner />}
    </section>
  );
};

export default AddAlbum;
