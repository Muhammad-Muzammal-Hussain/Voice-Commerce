import { useState, useEffect } from 'react';
import './SoundAnimation.css'
function SoundAnimation() {
  const [animationClass, setAnimationClass] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimationClass((prevClass) => (prevClass === '' ? 'animate' : ''));
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <span className={`sound-animation ${animationClass}`}>
      <span>.</span>
      <span>.</span>
      <span>.</span>
    </span>
  );
}
export default SoundAnimation