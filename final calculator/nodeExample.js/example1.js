const http=require('http');
const server=http.createServer((req,res)=>{
    res.writeHead(200,{'content-Type':'text /html'});
    res.write("<h1>welcome to student Info System</h1>");
 res.write("<p>student name:shreya</p>");
 res.write("<p>Corse:BCA</p>");
 res.write("<p>Year:second year</p>");
 res.end();
});
//start server on port 3000
server.listen(3000,()=>{
    console.log('Server running at http://localhost:3000');
});