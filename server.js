const http = require('http')
const url = require('url')

function convertStringtoJSON(data)
{
    try{
        return JSON.parse(data)
    }
    catch(excp){
        return data
    }
}

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true)
    const pathname = parsedUrl.pathname
    const query = parsedUrl.query

    if (req.method === 'GET' && pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'application/json' })

        if (query.message === 'hi') {
            res.end(JSON.stringify({ msg: 'Hello, How are you?' }))
        } else {
            res.end(JSON.stringify({ msg: 'Hello' }))
        }
        return
    }

    if (req.method === 'POST' && pathname === '/api/sayhi') {
        let body = ''

        req.on('data', (chunk) => {
            body += chunk.toString()
        })

        req.on('end', () => {
            const data = convertStringtoJSON(body)

            res.writeHead(200, { 'Content-Type': 'application/json' })

            if (data.name) {
                res.end(JSON.stringify({
                    msg: `Hello ${data.name}, How are you?`
                }))
            } else {
                res.end(JSON.stringify({
                    msg: 'Hello, How are you?'
                }))
            }
        })

        return
    }

    res.writeHead(404, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'Not Found' }))
})

server.listen(9818, () => {
    console.log('Server is running at http://localhost:9818')
})