import Image from "next/image";
import Api from "../../api/api";
import "./index.css";
import { v4 as uuidv4 } from "uuid";

type Props = {
  albumId: number;
};

const Album = async ({ albumId }: Props) => {
  const data = await Api.getPhotos(albumId);

  return (
    <div className="album-container">
      {Array.isArray(data) ? (
        data.map((photo) => (
          <div className="photo-container" key={photo.id || uuidv4()}>
            <Image
              src={photo.url}
              alt={`Photo ${photo.id}`}
              className="photo-img"
              width={150}
              height={150}
              priority={false}
            />
          </div>
        ))
      ) : (
        <div>Ошибка</div>
      )}
    </div>
  );
};

export default Album;