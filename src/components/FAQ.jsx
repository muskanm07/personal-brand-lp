const questions = [
  {
    q: "Who is this guide for?",
    a: "This resource is designed for people who want a clear strategy to improve their results and grow faster."
  },
  {
    q: "How will I receive the guide?",
    a: "After submitting the form, you will receive access to the resource instantly."
  },
  {
    q: "Is this really free?",
    a: "Yes, the guide is completely free. It is created to provide immediate value."
  }
];


export default function FAQ() {

  return (
    <section className="py-20 max-w-5xl mx-auto px-8">

      <h2 className="text-4xl font-bold text-center">
        Frequently Asked Questions
      </h2>


      <div className="mt-10 space-y-5">

        {questions.map((item,index)=>(

          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow"
          >

            <h3 className="font-bold text-lg">
              {item.q}
            </h3>

            <p className="text-slate-600 mt-2">
              {item.a}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}