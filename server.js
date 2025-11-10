const http=require("http")

const server=http.createServer(function(req,res){
    res.end("<h1>Server is running</h1>")
    res.writeHead(200)
})

server.listen(8000,function(){
    console.log("Http server is running")
})