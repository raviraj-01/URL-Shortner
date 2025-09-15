import clientPromise from "@/lib/mongodb"

export async function POST(request) {
    const body = await request.json()
    const client = await clientPromise;
    const db = client.db("urlshort")
    const collection = db.collection("url")

    //we have to give a condition if a shorturl already exists
    const doc = await collection.findOne({shorturl: body.shorturl})
    if(doc){
        return Response.json({success: false, error:true, message: 'url already exists'})
    }
    // inserting of data
    const result = await collection.insertOne({
        url: body.url,
        shorturl: body.shorturl
    })
  return Response.json({success: true, error:false, message: 'url generated' })
}