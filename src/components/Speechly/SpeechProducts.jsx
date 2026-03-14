// import "./App.css"
// import './Speechly.css'
// const axios = require('axios');

import 'regenerator-runtime/runtime' 
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import useClipboard from "react-use-clipboard";
import {useEffect, useState} from "react";
import Items from '../Items';
import SoundAnimation from '../SoundAnimation/SoundAnimation';
import { async } from 'regenerator-runtime';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setAddItemtoCart, setOpenmyCart } from '../../app/CartSlice';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';
import {Card,
    CardBody,
    Image,
    Stack,
    Text,
    Heading,
    Button,
    Divider,
    ButtonGroup,
    CardFooter} from '@chakra-ui/react'
    
const SpeechProducts = () => {
    // const iconStyle={
    //     filter:"invert(1)"
    // }
    const dispatch=useDispatch()
    // console.log(items)
    const addToCart = () => {
      const item={  title, name, img, color, shadow, price }
    dispatch(setAddItemtoCart(item))
    }
    
    const onCartToggle = () => {
      dispatch(
        setOpenmyCart({
          cartState:true
        })
      )
    }
    const { transcript, browserSupportsSpeechRecognition } = useSpeechRecognition();
    // const [search,setSearch]=useState(transcript)
    const [query, setQuery] = useState("");
    const [colorFilter, setColorFilter] = useState("");

    const [textToCopy, setTextToCopy] = useState();
    const [filteredItems,setFiteredItems]=useState([])
    const [products, setProducts] = useState([]);

    // const [textareaValue,setTextareaValue]=useState('')
    // const [isCopied, setCopied] = useClipboard(textToCopy, {
        // successDuration:1000
    // });
    // const fetchData = async () => {
    //     const options = {
    //       method: 'GET',
    //       headers: {
    //         'X-RapidAPI-Key': 'bd864578f8mshaf369693cb5132ep18dd7cjsn2b1a4496fa21',
    //         'X-RapidAPI-Host': 'the-sneaker-database.p.rapidapi.com'
    //       }
    //     };
      
    //     try {
    //       const response = await fetch('https://shoes-collections.p.rapidapi.com/shoes/3', options);
    //       const data = await response.json();
    //       console.log(data);
    //       setProducts(data.results);
    //     } catch (error) {
    //       console.error(error);
    //     }
    //   };
      
    //   useEffect(() => {
    //     fetchData();
    //   }, []);
    // const fetchData = async () => {
    //     try {
    //       const response = await fetch('https://api.stockx.com/api/browse?productCategory=sneakers', {
    //         headers: {
    //           'x-api-key': 'YOUR_API_KEY',
    //           'Content-Type': 'application/json'
    //         }
    //       });
          
    //       if (response.ok) {
    //         const data = await response.json();
    //         console.log(data);
    //         setProducts(data);
    //       } else {
    //         throw new Error('Request failed');
    //       }
    //     } catch (error) {
    //       console.error(error);
    //     }
    //   };
      
    //   useEffect(() => {
    //     fetchData();
    //   }, []);
      
    const categoryId = 123;
    useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await axios.get(
              `https://api.escuelajs.co/api/v1/products/?/categories/{4}/products`
            );
            const data = response.data;
            setProducts(data);
          } catch (error) {
            console.log(error);
          }

        };
    
        fetchData();
      }, []);
    // let id;
    useEffect(() => {
        if (products) {
          const filteredProducts = products.filter((item) => {
            const titleMatch = item.title.toLowerCase().includes(query.toLowerCase());
            const textMatch = item.category.name.toLowerCase().includes(query.toLowerCase());
            const description = item.description.toLowerCase().includes(query.toLowerCase());
            const colorMatch = colorFilter === "" || item.color.toLowerCase() === colorFilter.toLowerCase() ;
            item.category.name.toLowerCase() === 'shoes'
            return titleMatch && colorMatch || textMatch || description;
          });
          setFiteredItems(filteredProducts);
          setQuery(transcript.trim());
        }
      }, [transcript, products, query, colorFilter]);
    // useEffect(() => {
    //     if (products) {
    //         const filteredProducts = products.filter((item) =>
    //           (item.title).toLowerCase().includes(query.toLowerCase())
    //         );
    //         setFiteredItems(filteredProducts);
    //         setQuery(transcript.trim());
    //     }
    //   }, [transcript, products, query]);
      
    // const products=products
    const startListening = () => SpeechRecognition.startListening({ continuous: true, language: 'en-PAK' });

    if (!browserSupportsSpeechRecognition) {
        return null
    }
    // const filterCriteria = {
    //     color: 'blue',
    //     title: 'shirt'
    //   };
//     const filteredItems = items.filter((item) =>
//     item.title.toLowerCase().includes(query.toLowerCase())
//   );
// const filteredItems = items.filter((item) => {
// if(query==''){
//     return item;
// }  else if(item.title.toLowerCase().includes(query.toLowerCase())){
//     return item;
// }  
// })
let words = transcript.split(' ')
const handleTextareaChange = (e) => {
    setTextareaValue(e.target.value);
  };
const handleInputChange = (e) => {
    setQuery(e.target.value);
  };
//   const handleTextAreaClick = () => {
//     setTextToCopy(transcript);
//   };


// try {
// 	const response = await fetch(url, options);
// 	const result = await response.text();
// 	console.log(result);
// } catch (error) {
// 	console.error(error);
// }

    return (
        <>
            <div className="container text-center pt-32">
                <h2 className='font-bold text-3xl'>Search the products with your voice</h2>
                <br/>
                {/* <p>A React hook that converts speech from the microphone to text and makes it available to your React
                    components.</p> */}

                {/* <textarea className="main-content" onClick={() =>  setTextToCopy(transcript)} */}
                <div className='mx-auto w-[95%] h-[50%]'>

              {transcript &&  <textarea className={`main-content outline-none resize-none text-xl font-extrabold ${words%2!==0?'text-blue-400':'text-white'}  px-2 bg-black mb-4 p-1 w-[100%] h-[20%] `}
                // onChange={(e)=>setQuery(e.target.value.trim())}
        //   onChange={handleInputChange}

                    // {
                    //     ...words.map((word,index)=>{
                    //         const mystyle = index % 2 === 0 ? { color: 'white' } : { color: 'blue' };
                    //         return(
                    //             <span style={mystyle} key={index}>{word}</span>
                    //         )
                    //     })
                    // }
                    value={words.join(' ')}
                >
                
                </textarea>
                }
                </div>
              {/* {transcript} */}
                {/* <textarea
          className="main-content"
          onClick={handleTextAreaClick}
          value={transcript}
          onChange={handleInputChange}
          readOnly
        /> */}

                <div className="btn-style gap-5 flex justify-center md:flex-wrap">

                    {/* <button onClick={setCopied} className='bg-black text-white p-1 px-4 rounded shadow-black blur-effect-theme my-2'>
                        {isCopied ? 'Copied!' : 'Copy to clipboard'}
                    </button> */}
                    {/* <button  onClick={startListening} className='bg-black text-white p-1 px-4 rounded shadow-black blur-effect-theme my-2'>Start Listening</button> */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-white cursor-pointer bg-blue-500 rounded-full p-2" onClick={startListening}>
  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
</svg>

                    {/* <button onClick={SpeechRecognition.stopListening} className='bg-black text-white p-1 px-4 rounded shadow-black blur-effect-theme my-2'>Stop Listening</button> */}
                   <img src="microphone-slash.webp" alt="" className='w-16 h-16 text-white bg-blue-500    rounded-full p-2 invert cursor-pointer' onClick={SpeechRecognition.stopListening} />
                </div>
                {/* <ul>
                    {
                        items.map((items)=>{
                            return(
                     items.filter((item)=>{
return(

                        
                        item.title.toLowerCase().includes(query).map((item)=>{
                            return(
                                <Items
                                    key={item.title}
                                />
                            )
                        })
)
                        })   
                            )}
                        )
                    }
                </ul> */}
                <ul className='grid grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 items-center gap-4 p-8'>
          {/* {filteredItems.map((item) => (
            <Items key={item.id} {...item} {...item.title} {...item.text} {...item.price} {...item.img} />
          ))} */}
          {filteredItems.map((item) => {
            {/* <Items key={item.id} {...item} /> */}
            return(
                <>
              {/* <div className='grid grid-cols-4 gap-5 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1'>
              <div className='rounded-lg shadow'>
              <div className="flex">

              <div className='text-left'>
                
              <h1 className='font-semibold'>{item.title}</h1>
              <p>{item.category.name}</p>
              </div>
              
              <div className={`flex gap-4 ${ ' justify-center items-center'} `}>

<button   onClick={()=> addToCart()}
        type="button"
        className="bg-white/90 blur-effect-theme button-theme p-0.5 shadow shadow-sky-200"
       
      >
        <ShoppingBagIcon className="icon-style text-slate-900" />
      </button>
  <button  onClick={()=> {addToCart();onCartToggle();}} className='bg-slate-100 item-btn2 text-sm rounded-sm p-1'>Add to cart</button>
</div>
              <div>
                <img src={item.category.image} alt="" className='w-[100%]'/>
              </div>
              </div>

              </div>
              </div> */}
              <Card maxW='sm'>
  <CardBody>
    <Image
      src={item.category.image}
      alt='Green double couch with wooden legs'
      borderRadius='lg'
    />
    <Stack mt='6' spacing='3'>
      <Heading size='md'>{item.title}</Heading>
      <Text>
       {item.description}
      </Text>
      <Text color='blue.600' fontSize='2xl'>
        ${item.price}
      </Text>
    </Stack>
  </CardBody>
  <Divider />
  <CardFooter>
    <ButtonGroup spacing='2'>
      <Button variant='solid' colorScheme='blue'
      onClick={()=> {addToCart();onCartToggle();}}
      >
        Buy now
      </Button>
      <Button variant='ghost' colorScheme='blue'
      
      onClick={()=> addToCart()}>
        Add to cart
      </Button>
    </ButtonGroup>
  </CardFooter>
</Card>
                </>
            )
          })}
        </ul>

            </div>

        </>
    );
};

export default SpeechProducts;