const http = require('http')
const https = require('https')

function convertStringtoJSON(data)
{
    try{
        return JSON.parse(data)
    }
    catch(excp){
        return data
    }
}

function request(method, protocol, host, port, path, payload)
{
    let client = protocol === 'https' ? https : http

    if (method === 'GET' && payload) {
        const query = new URLSearchParams(payload).toString()
        path = path + (path.includes('?') ? '&' : '?') + query
    }

    const options = {
        host: host,
        port: port,
        method: method,
        path: path,
        headers: {
            'Content-Type': 'application/json'
        }
    }

    let req = client.request(options, (resp) => {
        let respdata = ''

        resp.on('data', (chunk) => {
            respdata += chunk.toString()
        })

        resp.on('end', () => {
            console.log(convertStringtoJSON(respdata))
        })
    })

    if (method === 'POST' && payload) {
        req.write(JSON.stringify(payload))
    }

    req.end()
}

module.exports = { request }