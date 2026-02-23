import React, { useContext } from "react";
import { AlbumContextAPI } from "../../context/AlbumContext";
import Spinner from "../../helpers/Spinner";
import { NavLink } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa6";

const DashBoard = () => {
  let { albums, isloading } = useContext(AlbumContextAPI);
  console.log(albums);
  return (
    <div className="p-8 w-[80%]">
      <h2 className="text-5xl font-bold text-center tracking-wide text-blue-800 mb-6">
        🎶 Top Albums 🎶
      </h2>
      <section className="flex mt-10 gap-3 overflow-x-auto scrollbar-hide">
        

        {albums.map((album) => {
          return (
            <NavLink
              to="/album-details"
              state={{ album }}
              key={album.albumId}
              className="p-5 ml-8 bg-blue-900 rounded-lg shrink-0 "
            >
              <img
                src={album.albumPoster}
                alt=""
                className="w-[180px] h-[250px] rounded-lg animate-shine"
              />
              <h3 className="text-center mt-3 text-xl">{album.albumTitle}</h3>

              
            </NavLink>
            
          );
          
        })}
      </section>
      
      {isloading && <Spinner />}
    </div>
  );
};

export default DashBoard;
