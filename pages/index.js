import React from "react"

import Head from "next/head"

import { Grid, Button, Typography } from "@mui/material"

import { db } from "../Firebase/FirebaseInit"
import { collection, query, orderBy, onSnapshot, where } from "firebase/firestore";

import { motion } from "framer-motion"


export default class Index extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
          works: [],
          imgs: [],
          bio: false
        };
        
    }

    componentDidMount() {

      

      
  
      }

        render() {

            let sortedImgs = []

            this.props.imgs.forEach((img) => {
              let found = false
              sortedImgs.forEach((sImg, index) => {
                if (img.collection == sImg.collection) {
                  found = true
                  sortedImgs[index].imgs = [...sortedImgs[index].imgs, img]
                }
              })
              if (!found) {
                sortedImgs.push({collection: img.collection, imgs: [img]})
              }
      
            })

            console.log(sortedImgs)

            return (
                <div>
                    <Head>
                    <title>Denise Prints</title>
                    <meta name="viewport" content="width=device-width, initial-scale=1" />
                    <meta name="description" content="Gravel driveways, roads, and parking area repairs. New construction for Oak Harbor, coupeville, Greenbank, Freeland, Langley, Clinton and surrounding areas." />
                    <meta name="keywords" content="Driveways, Home, Parking resurfacing, Resonable rates, new driveway installation." />
    
                    
                    </Head>

                    <br />

                    <div style={{position: "relative", paddingLeft: "10vw"}}>
                        <img src="./print.png" style={{width: "50%", maxWidth: 600}} />
                        <img src="./blueberries.png" style={{width: "50vw", position: "absolute", left: "45vw", top: "30%", maxWidth: 600}} />
                    </div>
    
                    {/* <Grid container style={{position: "relative", backgroundColor: "#FFE2D9"}}>
                        <Grid item xs={6} sm={6} md={6} style={{marginTop: "10%", paddingLeft: "5%"}}>
                            <Typography variant="h3" align="left"  > Denise Jones Rossacci </Typography>
                            <br />
                            <Typography variant="h4" align="left" style={{fontFamily: "Marcellus SC", width: 100}} > Prints and Printmaking </Typography>
                            <br />
                            <Button 
                            variant="text"
                            style={{
                            color: "#000000",
                            padding: "2%",
                            paddingLeft: 0,
                            paddingBottom: "1%",
                            
                            borderBottom: "1px solid black",
                            borderRadius: 0
                            
                            }}
                            onClick={() =>this.setState({bio: !this.state.bio})}                            
                            > 
                            <Typography align="right" variant="h5" style={{color: "#242424"}}>
                            About the artist
                            </Typography>
                            </Button>
                            <br />
                            
                        </Grid>
                        <Grid item xs={6} sm={6} md={6} >
                            <img src="./whitebird.svg" style={{width: "80%", marginTop: 100, maxHeight: 500}} />
                            <img src="./blackbird.svg" style={{width: "80%", position: "absolute", right: -80, top: 30, maxHeight: 700}} />
                            
    
                        </Grid>
                    </Grid> */}

                    <hr style={{borderColor: "black", margin: 20}}/>

                    <div style={{padding: 40}}>

                    <Typography variant="h3" align="left"  > Denise Jones Rossacci </Typography>
                    <br />
                    <Typography variant="h4" align="left" style={{fontFamily: "Marcellus SC", width: 100}} > Prints and Printmaking </Typography>
                    <br />
                    <Button 
                    variant="text"
                    style={{
                    color: "#000000",
                    padding: "2%",
                    paddingLeft: 0,
                    paddingBottom: "1%",
                    
                    borderBottom: "1px solid black",
                    borderRadius: 0
                    
                    }}
                    onClick={() =>this.setState({bio: !this.state.bio})}                            
                    > 
                    <Typography align="right" variant="h5" style={{color: "#242424"}}>
                    About the artist
                    </Typography>
                    </Button>
                    <br />
                    </div>
                            
                    {this.state.bio ? 
                    <div>
                        <Typography align="left" variant="h4" style={{color: "#242424", marginTop: 50, padding: "5%"}}>
                            
                            Hi! My name is Denise Rossacci. 
                        </Typography>
                        <Typography align="center" variant="h5" style={{color: "#242424", marginTop: 50, padding: "5%"}}>
                            
                        Raised in an Air Force family, I grew up primarily overseas, graduating from high school in the Netherlands. In 1992 my family settled in Puyallup, Washington. Shortly after, I moved onto college in California, then onto Connecticut, Oklahoma, Colorado and full circle back to Washington. Today, I live in the Historic District of Snohomish and am energized by the people, the buildings and nature of the area.
                        </Typography>
 
                        <Typography align="center" variant="h5" style={{color: "#242424", marginTop: 50, padding: "5%"}}>
My current series of linoleum block prints are inspired by strolling along First street where you can catch a glimpse of the Snohomish Gazebo, walks along the river where you can capture a view of the BNSF Railway Snohomish River Bridge, and relaxing in an chair on my back porch as the hot air balloons take off from Harvey Airfield.  
                        </Typography>
 
                 
                    </div>
                    :
                    null
                    }
                    
    
                    <div style={{display: "block", backgroundColor: "#242424"}}>
                        <br />
                    <Typography align="left" variant="h2" style={{color: "#FFFFFF", margin: "5%"}}> Works </Typography>

                                      
                    <Grid container style={{height: "80vw", minHeight: 440, maxHeight: 800, position: "relative"}}>
                        {sortedImgs.length > 0 ? sortedImgs.map((col, index) => {
                            console.log(col)
                            if (col.imgs.length >= 3){
                            return (
                            <Grid container key={index} item xs={12} sm={12} md={12} style={{position: "absolute"}}>
                                <Grid item xs={12}>
                                <motion.div animate={{x: ["30vw", "30vw", "40vw"], opacity: [0,1,1,1,1,1,1,1,1,0,0,0]}} transition={{duration: 12, delay: 12 * (index)}} style={{}}>
                                    <Typography align="left" variant="h3" style={{ fontFamily: "Marcellus SC", color: "#FFFFFF", marginBottom: "5%", maxWidth: "50vw"}}> {col.collection} </Typography>
                                </motion.div>
                                </Grid>
                               
                                    <Grid item xs={4} sm={4} md={4}>
                                        <motion.div animate={{ opacity: [0,1,1,1,1,1,1,0,0,0,0,0]}} transition={{duration: 12, delay: 12 * (index)}} style={{display: "grid", padding: "5%"}}>
                                            <img src={col.imgs[0].url} style={{width: "100%", margin: "auto", maxWidth: 300}}/>
                                            <Typography align="center" variant="caption" style={{ fontFamily: "Marcellus SC", color: "#FFFFFF", padding: "5%"}}> {col.imgs[0].message} </Typography>
                                        </motion.div>
                                    </Grid>
                                    <Grid item xs={4} sm={4} md={4}>
                                        <motion.div animate={{ opacity: [0,1,1,1,1,1,1,0,0,0,0,0]}} transition={{duration: 12, delay: 12 * (index) + 1}} style={{display: "grid", padding: "5%"}}>
                                            <img src={col.imgs[1].url} style={{width: "100%", margin: "auto", maxWidth: 300}}/>
                                            <Typography align="center" variant="caption" style={{ fontFamily: "Marcellus SC", color: "#FFFFFF", padding: "5%"}}> {col.imgs[1].message} </Typography>

                                        </motion.div>
                                    </Grid>
                                    <Grid item xs={4} sm={4} md={4}>
                                        <motion.div animate={{ opacity: [0,1,1,1,1,1,1,0,0,0,0,0]}} transition={{duration: 12, delay: 12 * (index) + 2}} style={{display: "grid", padding: "5%"}}>
                                            <img src={col.imgs[2].url} style={{width: "100%", margin: "auto", maxWidth: 300}}/>
                                            <Typography align="center" variant="caption" style={{ fontFamily: "Marcellus SC", color: "#FFFFFF", padding: "5%"}}> {col.imgs[2].message} </Typography>

                                        </motion.div>
                                    </Grid>
                               
                            </Grid>
                            )
                        }
                        })
                        :
                        null
                        }
                        
                        <Grid item xs={12} sm={12} md={12} >
                           
                        <Button 
                            style={{
                            position: "absolute",
                            color: "white",
                            right: "5%",
                            bottom: "5%",
                  
                            paddingTop: 0,
                            marginTop: "2%",
                            borderBottom: "1px solid white",
                            borderRadius: 0
                            
                            }}
                
                            href="/works"
                            
                            > 
                            <Typography variant="h5" >
                            View All Works
                            </Typography>
                        </Button>
    
                        </Grid>
                    </Grid>
                    
                        
    
                    </div>

                    {/* <div style={{display: "block", backgroundColor: "#242424"}}>
                        <br />
                    <Typography align="left" variant="h3" style={{color: "#FFFFFF", margin: "5%"}}> Works </Typography>

                                      
                    <Grid container style={{height: 650, position: "relative"}}>
                        {this.props.imgs.length > 0 ? this.props.imgs.map((img, index) => {
                            return (
                            <Grid key={index} item xs={12} sm={6} md={4} style={{position: "absolute"}}>
                               

                                <motion.div animate={{x: ["0vw", "50vw", "100vw"], opacity: [0,1,1,1,1,1,1,0,0,0,0,0]}} transition={{duration: 12, delay: 5 * (index)}} style={{display: "grid", padding: 40, height: 300}}>
                                    <Typography align="left" variant="h4" style={{ fontFamily: "Marcellus SC", color: "#FFFFFF", margin: "5%"}}> {img.item} </Typography>
                                    <br />
                                  <img src={img.url} style={{maxHeight: 300, margin: "auto", maxWidth: "30vw"}}/>
                                  <br />
                                  <Typography align="center" variant="subtitle1" style={{ color: "#FFFFFF", margin: "5%", maxWidth: "30vw"}}> {img.message} </Typography>

                                </motion.div>
                            </Grid>
                            )
                        })
                        :
                        null
                        }
                        
                        <Grid item xs={12} sm={12} md={12} >
                           
                        <Button 
                            style={{
                            position: "absolute",
                            color: "white",
                            right: "5%",
                            bottom: "5%",
                            padding: "2%",
                            paddingTop: 0,
                            marginTop: "2%",
                            borderBottom: "1px solid white",
                            borderRadius: 0
                            
                            }}
                
                            href="/works"
                            
                            > 
                            <Typography variant="h5" >
                            View All Works
                            </Typography>
                        </Button>
    
                        </Grid>
                    </Grid>
                    
                        
    
                    </div> */}
    
                    <br />
                    <br />
    
                    <Typography variant="h3" align="center"  > Contact </Typography>
                    <br />
    
                    <Grid container style={{position: "relative", backgroundColor: "#FFE2D9"}}>
                      <Grid item xs={12} sm={12} md={4} style={{paddingRight: 40, paddingLeft: 40}}>
                        <br />
                        <Typography variant="h6" align="center"  > Unlock the Power of Artistry and Imagination  </Typography>
                       

    
                            
                        </Grid>
                        <Grid item xs={12} sm={12} md={4} style={{paddingRight: 40, paddingLeft: 40}}>
                        <br />
                        <Typography variant="h6" align="center"  > -  </Typography>

    
                            
                        </Grid>
                        <Grid item xs={12} sm={12} md={4} style={{paddingRight: 40, paddingLeft: 40}}>
                        <br />
                       
                        <Typography variant="h6" align="center"  > Contact Denise Jones Rossacci for Exquisite Prints and Printmaking Services  </Typography>

    
                            
                        </Grid>
                       
                    </Grid>  
                    <br />

                   
                <Grid container alignItems="center" style={{ padding: "2%"}} >
                    <Grid item xs={12} sm={3} md={3}>
                        
                        <img src={"/Email.svg"} alt={"Email"} style={{display: "flex", margin: "auto", height: 130}} />
                   
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        
                        <Typography align="center" variant="h4" style={{fontFamily: "Marcellus SC", color: "#242424", padding: "5%", paddingTop: 0}}> Email </Typography>
             
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                        
                        <Typography align="center" variant="h6" style={{color: "#242424", padding: "2%"}}> denisejonesrossacci@gmail.com </Typography>
             
                    </Grid>
                    
                </Grid>

                <Grid container alignItems="center" style={{ padding: "2%"}} >
                    <Grid item xs={12} sm={3} md={3}>
                        
                        <img src={"/facebook.svg"} alt={"Facebook"} style={{display: "flex", margin: "auto", height: 70, marginBottom: 20}} />
                   
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        
                        <Typography align="center" variant="h4" style={{fontFamily: "Marcellus SC", color: "#242424", padding: "5%"}}> Facebook </Typography>
             
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                        
                        <Typography align="center" variant="h5" style={{color: "#242424", padding: "2%"}}> Denise Jones Rossacci </Typography>
             
                    </Grid>
                    
                </Grid>

                 <Grid container alignItems="center" style={{ padding: "2%"}} >
                    <Grid item xs={12} sm={3} md={3}>
                        
                        <img src={"/insta.svg"} alt={"Instagram"} style={{display: "flex", margin: "auto", height: 100, marginBottom: 0}} />
                   
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        
                        <Typography align="center" variant="h4" style={{fontFamily: "Marcellus SC", color: "#242424", padding: "5%"}}> Instagram </Typography>
             
                    </Grid>
                    <Grid item xs={12} sm={6} md={6}>
                        
                        <Typography align="center" variant="h5" style={{color: "#242424", padding: "2%"}}> @denisejonesrossacci </Typography>
             
                    </Grid>
                    
                </Grid> 
                <br />
                <br />


                <Button 
                            style={{
                
                           display: "flex",
                           margin: "auto",
                           borderBottom: "1px solid black",
                           borderRadius: 0,
                           
                            
                            }}
                
                            onClick={() => window.open("https://bergquistapplications.com")}
                            
                            > 
                            <Typography variant="h6" style={{}} >
                            Website created by Bergquist Applications LLC
                            </Typography>
                        </Button>

                        <br />
                               
                </div>
            )
        
        }

        
    
}