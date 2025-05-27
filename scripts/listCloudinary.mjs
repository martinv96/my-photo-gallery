import { v2 as cloudinary } from 'cloudinary';

console.log('Début du script');

cloudinary.config({
  cloud_name: 'dmtrdmgah',
  api_key: '421868424437754',
  api_secret: 'N6-IsqhddzWFs7SHfvBxB1xB6AY',
});

cloudinary.api.resources({
  type: 'upload',
  max_results: 500,
}, function(error, result) {
  if (error) {
    console.error('Erreur:', error);
  } else {
    if (result.resources.length === 0) {
      console.log('Aucune ressource trouvée');
    } else {
      result.resources.forEach(file => {
        console.log(file.secure_url);
      });
    }
  }
  console.log('Fin du script');
});

