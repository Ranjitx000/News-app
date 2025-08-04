import React, { Component } from 'react'
import Newsitem from './Newsitem'
import Spinner from './spinner';


export class News extends Component {
    articles= [
      // {
      //   "source": {
      //     "id": "bbc-sport",
      //     "name": "BBC Sport"
      //   },
      //   "author": null,
      //   "title": "Pakistan face Sri Lanka LIVE: Women’s T20 World Cup – cricket score, radio commentary, video highlights and text updates",
      //   "description": "Pakistan face Sri Lanka in the Women’s T20 World Cup at  Sharjah Cricket Association Stadium, Sharjah – follow text updates, radio commentary and video highlights.",
      //   "url": "http://www.bbc.co.uk/sport/cricket/live/cw0y2kx8d7lt",
      //   "urlToImage": "https://static.files.bbci.co.uk/ws/simorgh-assets/public/sport/images/metadata/poster-1024x576.png",
      //   "publishedAt": "2024-10-03T14:07:14.8637373Z",
      //   "content": "The Women's T20 World Cup is up and running after Bangladesh beat Scotland by 16 runs in the tournament opener.\r\nWe're back with the second instalment of today's double bill from the Sharjah Cricket … [+284 chars]"
      // },
      // {
      //   "source": {
      //     "id": "al-jazeera-english",
      //     "name": "Al Jazeera English"
      //   },
      //   "author": "Kevin Hand",
      //   "title": "LIVE: Pakistan vs Sri Lanka – ICC Women’s T20 World Cup 2024 cricket match",
      //   "description": "Follow our live build-up, score and commentary from the opening day of the Women’s T20 World Cup in Sharjah, UAE.",
      //   "url": "https://www.aljazeera.com/sports/liveblog/2024/10/3/live-pakistan-vs-sri-lanka-icc-womens-t20-world-cup-commentary-coverage-score",
      //   "urlToImage": "https://www.aljazeera.com/wp-content/uploads/2024/10/2024-05-29T125615Z_85913610_UP1EK5T0ZXQKN_RTRMADP_3_CRICKET-ODI-ENG-PAK-1727936690.jpg?resize=1920%2C1440",
      //   "publishedAt": "2024-10-03T10:38:48Z",
      //   "content": "blinking-dot\r\nLive updatesLive updates, \r\nFollow our live build-up, score and commentary from the opening day of the Womens T20 World Cup in Sharjah, UAE."
      // },
      // {
      //   "source": {
      //     "id": "espn-cric-info",
      //     "name": "ESPN Cric Info"
      //   },
      //   "author": null,
      //   "title": "PCB hands Umar Akmal three-year ban from all cricket | ESPNcricinfo.com",
      //   "description": "Penalty after the batsman pleaded guilty to not reporting corrupt approaches | ESPNcricinfo.com",
      //   "url": "http://www.espncricinfo.com/story/_/id/29103103/pcb-hands-umar-akmal-three-year-ban-all-cricket",
      //   "urlToImage": "https://a4.espncdn.com/combiner/i?img=%2Fi%2Fcricket%2Fcricinfo%2F1099495_800x450.jpg",
      //   "publishedAt": "2020-04-27T11:41:47Z",
      //   "content": "Umar Akmal's troubled cricket career has hit its biggest roadblock yet, with the PCB handing him a ban from all representative cricket for three years after he pleaded guilty of failing to report det… [+1506 chars]"
      // },
      // {
      //   "source": {
      //     "id": "espn-cric-info",
      //     "name": "ESPN Cric Info"
      //   },
      //   "author": null,
      //   "title": "What we learned from watching the 1992 World Cup final in full again | ESPNcricinfo.com",
      //   "description": "Wides, lbw calls, swing - plenty of things were different in white-ball cricket back then | ESPNcricinfo.com",
      //   "url": "http://www.espncricinfo.com/story/_/id/28970907/learned-watching-1992-world-cup-final-full-again",
      //   "urlToImage": "https://a4.espncdn.com/combiner/i?img=%2Fi%2Fcricket%2Fcricinfo%2F1219926_1296x729.jpg",
      //   "publishedAt": "2020-03-30T15:26:05Z",
      //   "content": "Last week, we at ESPNcricinfo did something we have been thinking of doing for eight years now: pretend-live ball-by-ball commentary for a classic cricket match. We knew the result, yes, but we tried… [+6823 chars]"
      // }
    ]
    constructor() {

        super();
        console.log(" i am constructor  from news component ")
this.state={
    articles:this.articles,
    loading:false,
    page:1
}
     }
      async componentDidMount(){
      let url=`https://newsapi.org/v2/top-headlines?country=us&category=&apiKey=8e0814e9622d41e387628ee3f52abe12&page=1&pagesize=${this.props.pagesize}`;
      this.setState({loading:true})
let data=await fetch(url)
let get= await data.json()
console.log(get);
this.setState({articles: get.articles,
  totalResults:get.totalResults,
loading:false
})
return this.articles
     }

     handlepre= async()=>{
    console.log('pre');
    let url=`https://newsapi.org/v2/top-headlines?country=us&category=&apiKey=8e0814e9622d41e387628ee3f52abe12&page=${this.state.page-1}&pagesize=${this.props.pagesize}`;
    this.setState({loading:true})
      let data=await fetch(url)
      let get= await data.json()
      console.log(get);
  
      this.setState({
        articles: get.articles,
        page:this.state.page-1,
        loading:false
      })
    
     }
     handlenext= async()=>{
      console.log('next');
      if (!(this.state.page+1>Math.ceil(this.state.totalResults/this.props.pagesize))) {
        
      this.setState({loading:true})
    
   
      let url=`https://newsapi.org/v2/top-headlines?country=us&category=&apiKey=8e0814e9622d41e387628ee3f52abe12&page=${this.state.page+1}&pagesize=${this.props.pagesize}`;
      let data=await fetch(url)
      let get= await data.json()

  
      this.setState({
        articles: get.articles,
        page:this.state.page+1,
        loading:false
      })
    }
       
      }


  render() {
    return (
      <div className='container my-3'>
        <h1 className='text-center'> Newscome Top Hedline</h1>
   { this.state.loading && <Spinner />}
        <div className='row'>
        {! this.state.loading &&this.state.articles.map((element)=>{
        
      return <div className="col-md-4" key={element.url}>
 <Newsitem   title={element.title? element.title.slice(0,28):""} description={element.description? element.description.slice(0,79):""} imageUrl={element.urlToImage} newsUrl={element.url} />
 </div>


        })}
           
        
            
        </div>
  <div className='container d-flex justify-content-between'>
  <button type="button" className="btn btn-dark  " disabled={this.state.page<=1} onClick={this.handlepre}> &larr; previous</button>
  <button type="button" className="btn btn-dark" onClick={this.handlenext } disabled={this.state.page+1>Math.ceil(this.state.totalResults/this.props.pagesize)}>Next &rarr;</button>

      </div>
      </div>
    )
  }
}

export default News
