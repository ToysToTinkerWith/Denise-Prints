import React, { useState, useEffect, useContext } from "react"

import Head from "next/head"

import WorksDatabase from "../../components/Works/WorksDatabase"

import NewWorks from "../../components/Works/NewWorks"
import EditWorks from "../../components/Works/EditWorks"

import { AuthContext } from "../../Firebase/FirebaseAuth"

import { motion } from "framer-motion"


import { Grid, Card, Button, Modal, Typography } from "@mui/material"




export default class ID extends React.Component {

  static contextType = AuthContext

    constructor(props) {
        super(props);
        this.state = {
          works: [],
          newWorks: false,
          editWorks: null,
        };
        
    }

    componentDidMount() {

      let place = window.location.pathname.split("/")

      console.log(place)

      this.setState({collection: place[2].replace(/_/g, " ")})



      if (place.length > 3) {
        this.setState({piece: place[3].replace(/_/g, " ")})
      }
      

      
    }

  
      
    render() {
      console.log(this.state)

      let sortedWorks = []

      console.log(this.props.works)

      if (this.state.piece) {
        this.props.works.forEach((work) => {
        if (this.state.collection == work.collection && this.state.piece == work.item) {
          sortedWorks.push(work)
        }
        })
      }
      else {
      this.props.works.forEach((work) => {
        if (this.state.collection == work.collection) {
          sortedWorks.push(work)
        }
      })
      }

      console.log(sortedWorks)

      if (sortedWorks.length > 0){
        if (this.state.piece) {
          return (
          <Modal 
               open={true} 
               
               style={{
                 overflowY: "auto",
                 overflowX: "hidden"
               }}>
                 <Card style={{backgroundColor: "#242424"}}>
                    <br />
                    <Typography align="center" variant="h3" style={{ color: "#FFFFFF", margin: "5%"}}> {sortedWorks[0].item} </Typography>
                    <Typography align="center" variant="h4" style={{ color: "#FFFFFF", margin: "5%"}}> {sortedWorks[0].collection} </Typography>
                    <br />
                    {this.props.imgs.length > 0 ? this.props.imgs.map((img, index) => {
                    let count = 0
                      if (img.collection == sortedWorks[0].collection && img.item == sortedWorks[0].item) {
  
                        return (
                          <div key={index} style={{display: "grid", padding: 20}}>
                            <img src={img.url} style={{width: "100%", margin: "auto"}}/>
                            <Typography align="center" variant="subtitle1" style={{ color: "#FFFFFF", margin: "5%"}}> {img.message} </Typography>
  
                          </div>
                        )
                      }
                    })
                    :
                    null
                    }
                 </Card>
               
               </Modal>
          )
        }
  
        else {
          return (
            <div >
                <Head>
                <title>Our Work</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content="We are grateful that our solution has been used within the whidbey island local communities, whether at homes, office buildings, restaurants, retreats, local businesses, government buildings, public settings or private outdoor areas. With permission from our wonderful customers, we are sharing with you information on some of our projects." />
                <meta name="keywords" content="Our Work, Roads, Driveways, Maintenance." />
  
                
                </Head>
  
                <div style={{backgroundColor: "#242424", overflow: "hidden"}}>
  
                {this.context.currentUser ? 
                this.context.currentUser.email == "denise.rossacci@gmail.com" ?
                <Button style={{float: "right", border: "1px solid white", margin: 10, padding: 0}} onClick={() => this.setState({newWorks: true})}>
                  <Typography variant="h6" style={{color: "white"}}> + </Typography>
                </Button>
                :
                null
                :
                null
                }

                
                  {sortedWorks.length > 0 ? 
                  
                  sortedWorks.map((work, index) => {
                      return (
                        <div key={index} style={{width: "100%", padding: 20}}>
                          {index == 0 ?
                          <Button style={{display: "block", width: "100%" }} href={"/works"}>
  
                            <Typography align="center" variant="h4" style={{ color: "#FFFFFF", margin: "5%", float: "right"}}> {work.collection} </Typography>
                            <Typography align="center" variant="h4" style={{ color: "#FFFFFF", margin: "5%", float: "right"}}> {"<"} </Typography>
  
                            <hr style={{color: "white"}} />
                          </Button>
                          :
                          null
                        }
                        <Button style={{display: "flex", border: "1px solid white", width: "100%", borderRadius: 15}}  href={window.location.pathname + "/" + work.item.replace(/ /g, "_")}>
                        <Grid container spacing={3}>
                          <Grid item sm={12}>
                          <Typography align="left" variant="h4" style={{ color: "#FFFFFF", margin: "5%"}}> {work.item} </Typography>
                          </Grid>
                          {this.props.imgs.length > 0 ? this.props.imgs.map((img, index) => {
                              if (img.collection == work.collection && img.item == work.item) {
                                return (
                                  <Grid item key={index} sm={12} md={6} style={{display: "flex", margin: "auto", padding: 20, marginBottom: 40}}>
                                    <Grid container spacing={6}>
                                    <Grid item xs={12} sm={6} >
                                    <img src={img.url} style={{width: "90%", paddingLeft: 20}}/>
                                    </Grid>
                                    <Grid item xs={12} sm={6} >
                                    <Typography align="center" variant="subtitle1" style={{ color: "#FFFFFF", padding: 10}}> {img.message} </Typography>
                                    </Grid>
                                    </Grid>
                                  </Grid>
                                  
                                )
                              }
                            })
                            :
                            null
                            }
                            </Grid>
                        </Button>
                              
                        </div>
                      )
                    
                  })
                  
                  :
                  null
                  }
                   
  
                </div>
  
  
                <div style={{backgroundColor: "#242424"}}>
                  <WorksDatabase works={sortedWorks} imgs={this.props.imgs} editWorks={(editWorks) => this.setState({editWorks: editWorks})} user={this.context.currentUser}/>
                </div>
  
  
                
  
  
  
               {this.state.newWorks ? 
               <Modal 
               open={true} 
               onClose={() => this.setState({newWorks: false})}
               style={{
                 overflowY: "auto",
                 overflowX: "hidden"
               }}>
                 <Card style={{backgroundColor: "#FFE2D9"}}>
                   <Button variant="contained" color="primary" style={{margin: "5%", backgroundColor: "#242424"}} onClick={() => this.setState({newWorks: false})}> Back </Button>
                   <NewWorks closeModal={() => this.setState({newWorks: false})} />
                 </Card>
               
               </Modal>
               
                :
                null
                }
  
              {this.state.editWorks ? 
               <Modal 
               open={true} 
               onClose={() => this.setState({editWorks: null})}
               style={{
                 overflowY: "auto",
                 overflowX: "hidden"
               }}>
                 <Card style={{backgroundColor: "#FFE2D9"}}>
                   <Button variant="contained" color="primary" style={{margin: "5%", backgroundColor: "#242424"}} onClick={() => this.setState({editWorks: null})}> Back </Button>
                   <EditWorks closeModal={() => this.setState({editWorks: null})} work={this.state.editWorks} />
                 </Card>
               
               </Modal>
               
                :
                null
                }
                           
            </div>
        )
        }
      }
      else {
        return(
          <div>

          </div>
        )
      }

      
        
    }
    
}