function DoctorsCard({ doc,user,handleDelete }) {
  // console.log(doc)
  return (
    <div
      key={doc.id}
      className="bg-white xl:max-h-[420px] max-h-[520px] xl:max-w-[620px] max-w-[320px]  gap-8  flex xl:flex-row  flex-col justify-center shadow-xl   items-center p-4"
    >
      <div className="w-full h-full flex-1 xl:max-h-full xl:max-w-full max-h-[200px] max-w-[200px]  flex justify-center items-center">
        <img
          src={doc.image}
          alt={doc.name}
          className=" w-full h-full rounded-full xl:rounded-md object-cover   "
        />
      </div>

      <div className="flex-1 max-w-310 h-full flex justify-start xl:pt-10 pt- relative items-start flex-col">
        <h3 className="text-3xl font-bold">{doc.name}</h3>
        <p className="text-xl  text-gray-600 mt-2 mb-3">{doc.note}</p>
        <div className="font-semibold tracking-wider uppercase mb-1 text-sm text-gray-500">Specialty</div>
        <p className="text-sm flex  mt-1 mb-1 text-blue-600 flex-wrap space-x-1 space-y-1 w-full justify-start items-start font-medium">
          {doc.specialty.map((data, index) =>(<div key={index} className=" py-1 px-3 rounded-xl border-none text-white bg-[#05a1ff] text-nowrap">{data}</div>))}
        </p>
        
        
        
        <a href={`/doctors/${doc._id}`} className="text-lg absolute bottom-5 right-3 text-blue-700 font-bold tracking-wider">Read More</a>
        {!user ? "":<a className="text-orange-600 absolute cursor-pointer top-0 left-0" href = {`doctors/edit/${doc._id}`}>Edit</a>  }
        {!user ? "":<button className="text-red-600 absolute cursor-pointer top-0 right-0" onClick={() => handleDelete(doc._id)}>Delete </button>  }
        

      </div>
    </div>
  );
}

function DoctorsCardMobile({ doc }) {
  return (
    <div
      key={doc.id}
      className="min-w-[220px] max-w-[220px] bg-white shadow rounded-xl p-4 flex-shrink-0"
    >
      <img
        src={doc.image}
        alt={doc.name}
        className="w-34 h-34 object-cover rounded-full mx-auto mb-3"
      />
      <h3 className="text-md font-bold text-center">{doc.name}</h3>
      <p className="text-sm text-blue-600 text-center">{doc.specialty}</p>
      <p className="text-xs text-gray-600 text-center mt-1">{doc.note}</p>
      <a href={`/doctors/${doc._id}`} className="text-lg   text-blue-700 font-bold tracking-wider">Read More</a>
    </div>
  );
}

export { DoctorsCard, DoctorsCardMobile };
