import React from "react"



import { Typography, Button } from "@mui/material"

import { DataGrid } from '@mui/x-data-grid';


export default class PostsDatabase extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            posts: [],
            post: null,
        };
        
    }

    componentDidMount() {
        
       
    }

    componentWillUnmount() {
      }

    render() {

        const Columns = [
  
            { 
            field: 'item', 
            headerName: <Typography variant="h6" style={{color: "#FFFFFF"}}> Item </Typography>, 
            flex: 2,
            minWidth: 50, 
            renderCell: (params) => (
                  
                <Button
                variant="contained"
                size="small"
                style={{ paddingLeft: 0, borderBottom: "1px solid white", borderRadius: 0}}
                onClick={() =>this.props.selWork({item: params.row.item, collection: params.row.collection})}
              >
                <Typography variant="subtitle2" style={{color: "#FFFFFF"}}> {params.row.item}  </Typography>
                
                </Button>
            ),
            },
            { 
                field: 'collection', 
                headerName: <Typography variant="h6" style={{color: "#FFFFFF"}}> Collection </Typography>, 
                type: "date",
                flex: 2,
                minWidth: 50, 
                renderCell: (params) => (
                      
                  <Typography style={{color: "#FFFFFF"}}> {params.row.collection} </Typography>
                ),
            },
            { 
            field: 'date', 
            headerName: <Typography variant="h6" style={{color: "#FFFFFF"}}> Date </Typography>, 
            type: "date",
            flex: 2,
            minWidth: 50, 
            renderCell: (params) => (
                  
              <Typography style={{color: "#FFFFFF"}}> {params.row.date} </Typography>
            ),
            },
          ]

          if(this.props.user) {
            if(true) {
                Columns.push(
                
                {
                headerName: <Typography variant="h6" style={{color: "#FFFFFF"}}> Edit </Typography>, 
                type: "date",
                flex: 1,
                minWidth: 20, 
                renderCell: (params) => (
                      
                    <Button
                    variant="contained"
                    size="small"
                    style={{ paddingLeft: 0, borderBottom: "1px solid white", borderRadius: 0}}
                    onClick={() =>this.props.editWorks(params.row.id)}
                  >
                    <Typography variant="subtitle2" style={{color: "#FFFFFF"}}> Edit </Typography>
                    
                    </Button>
                ),
                },
                )
            }
          }

        return (
            <>
                <DataGrid
                    autoHeight
                    pageSize={5}
                    rows={this.props.works} 
                    columns={Columns} 
                    sx={{
                        boxShadow: 2,
                        border: 2,
                        borderColor: '#FFFFFF',
                        '& .MuiButtonBase-root': {
                            color: '#FFFFFF',
                        },
                        '& .MuiTablePagination-displayedRows': {
                          color: '#FFFFFF',
                        },
                        
                      }}
                />

             
                
            </>
            
        )
    }
}