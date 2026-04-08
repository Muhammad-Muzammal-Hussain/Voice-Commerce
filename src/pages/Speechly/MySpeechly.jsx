// import React, { useEffect, useState } from 'react';
// import { SpeechProvider, useSpeechContext } from '@speechly/react-client';

// const MySpeechly= () => {
//     const { segment, toggleRecording } = useSpeechContext()
//     const { startRecording, stopRecording } = useSpeechContext();
//     const [isRecording, setIsRecording] = useState(false);
//     const [transcript, setTranscript] = useState('');
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');
  
//     const handleNameChange = (event) => {
//       setName(event.target.value);
//     };
  
//     const handleEmailChange = (event) => {
//       setEmail(event.target.value);
//     };
  
//     const handleSubmit = (event) => {
//       event.preventDefault();
//       // Perform form submission or any other action
//       console.log('Submitted:', { name, email });
//     };
  
//     const handleRecordingToggle = () => {
//       if (isRecording) {
//         stopRecording();
//       } else {
//         setTranscript('');
//         startRecording();
//       }
//       setIsRecording(!isRecording);
//     };
  
//     useEffect(() => {
//       if (transcript !== '') {
//         // Perform any action or update the state based on the transcript
//         // In this example, we set the transcript in the textarea
//         setTranscript((prevTranscript) => prevTranscript + transcript + ' ');
//       }
//     }, [transcript])
//     useEffect(() => {
//         if (segment) {
//           const transcript = segment.words.map((w) => w.value).join(' ');
//           setTranscript((prevTranscript) => prevTranscript + transcript + ' ');
//         }
//       }, [segment]);
    
//   return (
//     <div className='bg-theme'>
//       <h2>MyComponent</h2>

//       <form onSubmit={handleSubmit}>
//         <label>
//           Name:
//           <input type="text" name="name" value={name} onChange={handleNameChange} />
//         </label>
//         <br />
//         <label>
//           Email:
//           <input type="email" name="email" value={email} onChange={handleEmailChange} />
//         </label>
//         <br />
//         <button type="submit">Submit</button>
//       </form>

//       <button onClick={handleRecordingToggle}>
//         {isRecording ? 'Stop Recording' : 'Start Recording'}
//       </button>
//       <textarea
//         rows={4}
//         cols={50}
//         placeholder="Speak into the microphone..."
//         value={transcript}
//         readOnly
//       />
//     </div>
//   );
// };
  

//  export default MySpeechly 



import React from 'react'
export default function MySpeechly() {
const myButton = document.getElementById('myButton');

// Make sure that you call `microphone.initialize` from a user initiated
// action handler, like a button press.

const attachMicrophone = async () => {
  if (microphone.mediaStream) return;
  await microphone.initialize();
  await client.attach(microphone.mediaStream);
};

const handleClick = async () => {
  if (client.isActive()) {
    await client.stop();
  } else {
    await attachMicrophone();
    await client.start();
  }
};

myButton.addEventListener('click', handleClick);
  return (
    <div>
      <div id="myButton"></div>
    </div>
  )
}