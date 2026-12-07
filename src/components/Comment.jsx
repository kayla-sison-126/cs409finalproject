import ProfilePhotoDefaultSm from "./svgs/ProfilePhotoDefaultSm.jsx";

export default function Comment() {
  return (
    <div className="comment" style={{ margin: '8px', display: 'flex', gap: '10px'}}>
      <ProfilePhotoDefaultSm />
      <p style={{ color: '#974E6D', fontWeight: 'bold' }}>@loremipsum</p>
      <p>Lorem ipsum dolor sit amet!</p>
    </div>
  );
}
