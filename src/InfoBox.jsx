import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';


export default function InfoBox({ info }) {
  
  let hotUrl = 'https://surreyairheatingandcooling.com.au/wp-content/uploads/2018/03/hotweather.jpg '
  let coldUrl = 'https://images.unsplash.com/photo-1612208695882-02f2322b7fee?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000'
  let rainUrl = 'https://static.vecteezy.com/system/resources/thumbnails/042/146/565/small/ai-generated-beautiful-rain-day-view-photo.jpg'



  return (
    <div>
      <div>
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={info.humidity > 80 ? rainUrl : info.humidity > 15 ? hotUrl : coldUrl}
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
              {info.humidity>80 ? <ThunderstormIcon/> : info.humidity>15 ? <SunnyIcon/>:<AcUnitIcon/>}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"} >
              <div>
                <p>Tempreture = {info.temp}&deg;C</p>
                <p>Humidity = {info.humidity}</p>
                <p>Min Temp = {info.min}&deg;C</p>
                <p>Max Temp = {info.max}&deg;C</p>
                <p>The weather can be disceibed as <b><i>{info.weather}</i></b> and Feels like {info.feelsLike}&deg;C</p>
              </div>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}