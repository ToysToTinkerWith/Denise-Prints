import React from "react"

import { useRouter } from 'next/router'


import { Card, Button, Typography } from "@mui/material"

export default function Nav() {

 

        const router = useRouter()

            return (
                <Card style={{ border: "none", boxShadow: "none", borderRadius: 0, paddingRight: "10%", backgroundColor: router.asPath == "/" ? "#FFE2D9" : "#242424"}}>
                   
                                            

                            <Button 
                            variant="text"
                            style={{
                            color: "#000000",
                            float: "right",
                            padding: "2%",
                            paddingLeft: 0,
                            paddingBottom: "1%",
                            margin: "2%",
                            borderBottom: router.asPath == "/" ? null : "1px solid white",
                            borderRadius: 0
                            
                            }}
                
                            href="/works"
                            
                            > 
                            <Typography align="right" variant="h5" style={{color:  router.asPath == "/" ? "#242424" : "#FFFFFF"}}>
                            Works
                            </Typography>
                            </Button>
                            
                        
                        
                            <Button 
                            variant="text"
                            style={{
                            color: "#242424",
                            float: "right",
                            padding: "2%",
                            paddingLeft: 0,
                            paddingBottom: "1%",
                            margin: "2%",
                            borderBottom: router.asPath == "/" ? "1px solid black" : null,
                            borderRadius: 0

                            }}
                
                            href="/"
                            > 
                            <Typography variant="h5" style={{color:  router.asPath == "/" ? "#242424" : "#FFFFFF"}}>
                            Home
                            </Typography>
                            </Button>

                    
                                  
                </Card>
            )
        

        
    
    
}