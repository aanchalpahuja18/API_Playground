type RequestConfig = {
    requestUrl: string, 
    httpMethod: "GET" | "POST" | "PUT" | "PATCH" | "DELETE",
    headers: string,
    reqBody: string
}

async function handleRequests(req: RequestConfig, res: any) {
    
} 

module.exports = {handleRequests}