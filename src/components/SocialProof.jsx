export default function SocialProof(){

return(

<section className="py-20 max-w-6xl mx-auto px-8">

<h2 className="text-4xl font-bold text-center">
Trusted By People Growing Their Business
</h2>


<div className="grid md:grid-cols-3 gap-6 mt-10">


{
[
"Helped me understand exactly what to improve.",
"Simple, practical and valuable.",
"One of the best resources I've downloaded."
].map((t)=>(

<div className="p-6 bg-white rounded-2xl shadow">

<p>
"{t}"
</p>

</div>

))
}


</div>

</section>

)

}