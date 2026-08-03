export function Welcome() {
  return (
    <main className="min-h-screen flex bg-mist-900 dark:bg-white">
      <div className="flex min-h-screen w-64 flex-col p-7 block-screen bg-mist-950  ">
        
        <h1 className="text-4xl text-white dark:text-black">
          SanicoRPG
        </h1>

        <div className="mt-10 flex flex-1 flex-col p-1.2">
          
          <div className="flex flex-col gap-6">
            <p className="text-lg text-purple-500 dark:text-black">
              Inicio
            </p>

            <p className="text-lg text-purple-500 dark:text-black">
              Personagem
            </p>
          </div>

          <div className="mt-auto">
            <p className="text-lg text-purple-500 dark:text-black">
              Configuração
            </p>

            <div className="mt-10 max-w-sm rounded-xl bg-gray-800 p-6 shadow-lg">
              <h1 className="text-2xl font-bold text-white">Nível</h1>
              <div  className="flex gap-4 items-center">
                <p className=" text-sw text-white rounded-lg">10</p>
                <div>
                  <h1 className="text-lg text-white">Exp: 100/200</h1>
                  <div className="mt-2 h-2 w-full rounded-full bg-gray-300">
                    <div className="h-2 rounded-full bg-purple-500" style={{ width: '50%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-auto text-lg text-purple-500 dark:text-black">
            Sing Out
          </p>

        </div>

      </div>

      <div className="flex flex-1 flex-col p-6"> 
          <h1 className="text-2xl font-bold text-white">Painel do Personagem</h1>

          <div className="mt-10 flex justify-around ">

            <div className="mt-10 w-150 rounded-xl bg-gray-800 p-6 shadow-lg justify-around flex gap-4">
              <div>
                  <h1>imagem</h1>
              </div>

              <div>
                <h1 className="text-xl font-bold text-purple-500">Personagem</h1>
                <p className="text-lg text-white">Nível: 1</p>
                <p className="text-lg text-white">Exp: 100/200</p>
                <div className="mt-2 h-2 w-full rounded-full bg-gray-300">
                      <div className="h-2 rounded-full bg-purple-500" style={{ width: '50%' }}></div>
                    </div>

              </div>

            </div>
            <div className="mt-10 w-150  rounded-xl bg-gray-800 p-6 shadow-lg justify-around flex gap-4">
              <h1 className="text-xl font-bold text-purple-500">Atributos</h1>

              <div className="flex justify-around gap-2 text-white">
                <p>HP</p>
                <p>3600/ max:5000</p>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-gray-300">
                      <div className="h-2 rounded-full bg-red-500" style={{ width: '72%' }}></div>
              </div>

            </div>

          </div>
      </div>
    </main>
  );
}