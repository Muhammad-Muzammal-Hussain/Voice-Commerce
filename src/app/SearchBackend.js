// const axios = require('axios');

// const options = {
//   method: 'GET',
//   url: 'https://real-time-product-search.p.rapidapi.com/search',
//   params: {
//     q: 'Nike shoes',
//     country: 'us',
//     language: 'en'
//   },
//   headers: {
//     'X-RapidAPI-Key': 'bd864578f8mshaf369693cb5132ep18dd7cjsn2b1a4496fa21',
//     'X-RapidAPI-Host': 'real-time-product-search.p.rapidapi.com'
//   }
// };

try {
	const response = await axios.request(options);
	console.log(response.data);
} catch (error) {
	console.error(error);
}