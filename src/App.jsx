import './App.css';

const name = "Kiril";
const image = "https://upload.wikimedia.org/wikipedia/commons/1/18/Dog_Breeds.jpg";
const description = "dog";

const myFavoriteSite = {
  siteName: "Rozetka",
  url: "https://rozetka.com.ua/ua/computers-notebooks/c80253/",

}

const colors = ["Червоний", "Синій", "Зелений"]

const num1 = 5;
const num2 = 4;

function App() {

  return (
    <>    
      <h1>{name}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={image} alt={description} />
      <a target='_blank' href={myFavoriteSite.url}>{myFavoriteSite.siteName}</a>
      <p>{num1 + num2}</p>
      <ul>
        {colors.map(el => {
          return (
            <li key={el}>{el}</li>
          )
        })}
      </ul>
    </>
  )
}

export default App