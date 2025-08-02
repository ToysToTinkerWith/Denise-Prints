import React, { useState, useEffect, useContext } from "react"

import Head from "next/head"

import WorksDatabase from "../../components/Works/WorksDatabase"

import NewWorks from "../../components/Works/NewWorks"
import EditWorks from "../../components/Works/EditWorks"

import { AuthContext } from "../../Firebase/FirebaseAuth"



import { db } from "../../Firebase/FirebaseInit"
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

import { motion } from "framer-motion"


import { Grid, Card, Button, Modal, Typography } from "@mui/material"




export default class Work extends React.Component {

  static contextType = AuthContext

    constructor(props) {
        super(props);
        this.state = {
          works: [],
          imgs: [],
          newWorks: false,
          editWorks: null,
          selWork: null,
          selCol: null
        };
        
    }

    componentDidMount() {

     
    }

  
      
    render() {


      let sortedWorks = []

      this.props.works.forEach((work) => {
        let found = false
        sortedWorks.forEach((sWork, index) => {
          if (work.collection == sWork.works[0].collection) {
            found = true
            sortedWorks[index] = {works: [...sWork.works, work], num: sWork.num + 1}
          }
        })
        if (!found) {
          sortedWorks.push({works: [work], num: 1})
        }

      })

      console.log(sortedWorks)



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
                

                <Typography align="left" variant="h3" style={{color: "#FFFFFF", margin: "5%"}}> Collections </Typography>

                <Grid container  style={{height: "100%"}}>
                  {sortedWorks.length > 0 ? sortedWorks.map((work, index) => {
                    let ind = 0
                    console.log(work)
                    return (
                      <Grid item key={index} xs={12} sm={12} md={6} style={{padding: 10, height: 550}}>
                        <Button style={{border: "1px solid white", width: "100%", display: "grid", height: "100%", borderRadius: 15}} href={"/works/" + work.works[0].collection.replace(/ /g, "_")}>
                          <br />
                          <Typography align="center" variant="h4" style={{ color: "#FFFFFF", margin: "5%"}}> {work.works[0].collection} </Typography>
                          <Typography align="center" variant="h5" style={{ color: "#FFFFFF", margin: "5%"}}> {work.num} items</Typography>
                          <br />
                          
                          

                          {this.props.imgs.length > 0 ? this.props.imgs.map((img) => {
                          let count = 0
                            if (img.collection == work.works[0].collection) {
                              
                              this.state.imgs.forEach((countimg) => {
                                if (countimg.collection == img.collection) {
                                  count++
                                }
                              })
                                ind++

                              return (
                                <motion.div animate={{y: [(-200 * (ind - 1) - 40), ((-200 * (ind - 1)) - 50)], opacity: [0,1,1,1,1,1,1,0,0,0,0,0]}} transition={{duration: 10, delay: 10 * (ind -1) + index}} style={{display: "grid", padding: 20, height: 200}}>
                                  <img src={img.url} style={{maxWidth: 300, height: 200, width: "auto", margin: "auto"}}/>
                                  <Typography align="center" variant="caption" style={{ color: "#FFFFFF", margin: "5%"}}> {img.message} </Typography>

                                </motion.div>
                              )
                            }
                          })
                          :
                          null
                          }


                        </Button>
                      </Grid>

                    )

                  })
                  :
                  null
                  }
                  
                 
                   
                </Grid>

                </div>


                <div style={{backgroundColor: "#242424"}}>
                  <Typography align="left" variant="h3" style={{color: "#FFFFFF", padding: "5%", marginBottom: 0}}> All Works</Typography>

                  <WorksDatabase works={this.props.works} imgs={this.props.imgs} editWorks={(editWorks) => this.setState({editWorks: editWorks})} user={this.context.currentUser}/>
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

              {this.state.selWork ? 
               <Modal 
               open={true} 
               onClick={() => this.setState({selWork: null})}
               onClose={() => this.setState({selWork: null})}
               style={{
                 overflowY: "auto",
                 overflowX: "hidden"
               }}>
                 <Card style={{backgroundColor: "#242424"}}>
                    <br />
                    <Typography align="center" variant="h3" style={{ color: "#FFFFFF", margin: "5%"}}> {this.state.selWork.item} </Typography>
                    <Typography align="center" variant="h4" style={{ color: "#FFFFFF", margin: "5%"}}> {this.state.selWork.collection} </Typography>
                    <br />
                    {this.state.imgs.length > 0 ? this.state.imgs.map((img) => {
                    let count = 0
                      if (img.collection == this.state.selWork.collection && img.item == this.state.selWork.item) {

                        return (
                          <div style={{display: "grid", padding: 20}}>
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
               
                :
                null
                }
                           
            </div>
        )
    }
    
}