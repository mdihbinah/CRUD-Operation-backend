
const express = require('express')
const app = express()
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require('cors')
const port = 8000

// backend
// password: JqUnwMQnuEU4kr4n
// mongodb+srv://backend:JqUnwMQnuEU4kr4n@cluster0.6mg4csa.mongodb.net/?appName=Cluster0

app.use(cors())
app.use(express.json())
const uri = `mongodb://backend:JqUnwMQnuEU4kr4n@ac-m8tcky0-shard-00-00.6mg4csa.mongodb.net:27017,ac-m8tcky0-shard-00-01.6mg4csa.mongodb.net:27017,ac-m8tcky0-shard-00-02.6mg4csa.mongodb.net:27017/?ssl=true&replicaSet=atlas-q0lh1o-shard-0&authSource=admin&appName=Cluster0`

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});


// const run = async () => {

// }
// run().catch(console.dir)

// try{

// }
// catch(error){
//     console.log(error)
// }
// finally{

// }

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const db = client.db("simpleCrud");
    const usersCollection = db.collection('users')

    app.get('/users', async(req, res) =>{
      const cursor = usersCollection.find()
      const result = await cursor.toArray()
      res.send(result)
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('Simple CRUD server is Serving. ')

})

app.listen(port, () => {
    console.log(`Simple CRUD server is running on port ${port}`)

})


