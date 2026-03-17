import React, {useEffect,useState} from 'react'
import Newsitem from './Newsitem'
import Spinar from './Spinar'
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";

const News2=(props)=>{

  const[articles,setArticles]=useState([])
  const[loading,setloading]=useState(true)
  const[page,setpage]=useState(1)
  const[totalResults,settotalresult]=useState(0);
  
  
 const  capitalizeFirstLetter=(val)=>{
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

  
  

 const updateNews=async()=>{
    props.setProgress(0);
 console.log("surendra2")
    let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.catagary}&apiKey=fecdf877a56b4272997493d944e92106&page=${page}&pageSize=${props.pageSize}`;
   // this.setState({loading:true});
   setloading(true) 
   let url2=await fetch(url);
    props.setProgress(30);
    let url3= await url2.json();
    props.setProgress(60);
    setArticles(url3.articles);
    setloading(false);
    settotalresult(url3.totalResults)
    //this.setState({articles:url3.articles,totalResults:url3.totalResults,loading:false});
    props.setProgress(100);
  }
  useEffect(()=>{
document.title=`${capitalizeFirstLetter(props.catagary)}-NEWSAPP`;
  updateNews()
  },[]);
  
 
 
 
 const fetchMoreData =async() => {
    // a fake async api call like which sends
    // 20 more records in 1.5 secs
    
    //this.setState({page:this.state.page+1})
    let url=`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.catagary}&apiKey=fecdf877a56b4272997493d944e92106&page=${page+1}&pageSize=${props.pageSize}`;
   // this.setState({loading:true});
   setpage(page+1)
    setloading(true)
    let url2=await fetch(url);
    let url3= await url2.json();
    setArticles(articles.concat(url3.articles))
    settotalresult(url3.totalResults);
    setloading(false)
   // this.setState({articles:this.state.articles.concat(url3.articles),totalResults:url3.totalResults,loading:false});
  };
  
    return(
    
        <div className='container'>

          <h1 className="text-center"  style={{margin:'45px 0px',marginTop:'90px' }}><strong>Top headlines on {capitalizeFirstLetter(props.catagary)} catagory</strong></h1>
         <div className="text-center">{loading&&<Spinar/>}</div>
         <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length!==totalResults}
          loader={<div className="text-center my-4">
      <Spinar />
    </div>}
           style={{ overflowX: "hidden" }}
        >
          <div className="container">
          <div className="row">
            {articles.map((element,index)=>{
            return <div className="col-md-3" key={element.url+index}>
         <Newsitem title={element.title?element.title.slice(0, 40):""} description={element.description?element.description.slice(0,40):""} imageurl={element.urlToImage} url={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/></div>
         
        
          
            })}
             
        </div></div>
        </InfiniteScroll>
       
      </div>
      
    )
  
  }
News2.defaultProps={
    country:'us',
    pageSize:'1',
    catagary:'business'

  }

  News2.propTypes={
    country:PropTypes.string,
    pageSize:PropTypes.number,
    catagary:PropTypes.string

  
  }


export default News2
