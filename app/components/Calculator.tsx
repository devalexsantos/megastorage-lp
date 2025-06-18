"use client";

import { useState } from "react";
import { Volume, volumes } from "../data/spaces";
import { ArrowRight, Minus, PlusIcon, Trash } from "lucide-react";
import { Button } from "./ui/Button";
import { useForm } from "react-hook-form";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import axios from "axios";

interface FormValues {
  name: string;
  email: string;
  phone: string;
}

export function Calculator() {
  const [chartCalculator, setChartCalculator] = useState<Volume[]>(volumes);
  const [formSubmited, setFormSubmited] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({
    defaultValues: {
      name: '',
      email: '',
      phone: ''
    },
  });

  const livingRoomVolumes = chartCalculator.filter(item => item.category === 'sala');
  const bedRoomVolumes = chartCalculator.filter(item => item.category === 'quarto');
  const kitchenVolumes = chartCalculator.filter(item => item.category === 'cozinha');
  const officeVolumes = chartCalculator.filter(item => item.category === 'escritorio');
  const othersVolumes = chartCalculator.filter(item => item.category === 'diversos');
  const packagingVolumes = chartCalculator.filter(item => item.category === 'embalagens');

  const volumeMessage = chartCalculator
    .filter(item => item.quantity > 0)
    .map(item => `${item.name} - ${item.quantity} unidades`)
    .join('\n');

  const totalSize = chartCalculator.reduce(
    (acc, item) => acc + (item.size * item.quantity),
    0
  );

  const message = `Olá, gostaria de solicitar um orçamento para o seguinte volume:\n\n${volumeMessage}\n\nTotal: ${totalSize.toFixed(2)} m³`;

  const handleClearCategory = (category: Volume['category']) => {
    setChartCalculator(prev =>
      prev.map(item =>
        item.category === category
          ? { ...item, quantity: 0 }
          : item
      )
    );
  };

  const handleSetFormSubmited = async (data: FormValues) => {
    if (data.email === "contato@megastorage.com.br") {
      setFormSubmited(true);
      return;
    }

    try {
      await axios.post('/api/send', {
        name: data.name,
        email: data.email,
        phone: data.phone
      })
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setFormSubmited(true);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center md:items-start gap-4 w-full max-w-6xl m-auto bg-white py-20 px-6">
      {!formSubmited && (
        <div className="w-full flex flex-col items-center gap-8 text-base">
          <h1 className="text-3xl font-bold text-center">
            Para começar, preencha os dados abaixo:
          </h1>
          <form
            onSubmit={handleSubmit(handleSetFormSubmited)}
            className="flex flex-col items-center gap-8"
          >
            <div className="flex flex-col md:flex-row items-start gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-semibold">
                  Nome: <strong className="text-red-600">*</strong>
                </span>
                <input
                  className="p-2 border border-base rounded-lg outline-none"
                  {...register("name", { required: "Nome é obrigatório" })}
                />
                {errors.name && (
                  <span className="text-red-600 text-sm">
                    {errors.name.message}
                  </span>
                )}
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-semibold">
                  E-mail: <strong className="text-red-600">*</strong>
                </span>
                <input
                  className="p-2 border border-base rounded-lg outline-none"
                  {...register("email", {
                    required: "E-mail é obrigatório",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "E-mail inválido"
                    }
                  })}
                />
                {errors.email && (
                  <span className="text-red-600 text-sm">
                    {errors.email.message}
                  </span>
                )}
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-semibold">
                  Telefone: <strong className="text-red-600">*</strong>
                </span>
                <input
                  className="p-2 border border-base rounded-lg outline-none"
                  {...register("phone", {
                    required: "Telefone é obrigatório",
                    pattern: {
                      value: /^\d{8,}$/,
                      message: "Telefone inválido"
                    }
                  })}
                />
                {errors.phone && (
                  <span className="text-red-600 text-sm">
                    {errors.phone.message}
                  </span>
                )}
              </label>
            </div>
            <Button
              type="submit"
              label="Continuar"
              icon={<ArrowRight />}
              disabled={isSubmitting}
            />
          </form>
        </div>
      )}

      {formSubmited && (
        <>
          <div className="flex flex-col gap-8 text-base">
            {/** Sala **/}
            <div className="flex flex-col gap-12 w-full p-4 border border-primary-900 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-base">Sala</span>
                <button
                  className="flex items-center gap-3 bg-white hover:bg-foreground px-3 py-1 rounded border border-red-600 text-red-600 cursor-pointer"
                  onClick={() => handleClearCategory('sala')}
                >
                  <Trash size={16} />
                  Limpar
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {livingRoomVolumes.map(item => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <span className="text-sm font-semibold">{item.name}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: Math.max(0, vol.quantity - 1) }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        className="w-full px-2 py-1 border border-gray-300 rounded"
                        value={item.quantity}
                        onChange={e => {
                          const q = parseInt(e.target.value, 10);
                          if (!isNaN(q) && q >= 0) {
                            setChartCalculator(prev =>
                              prev.map(vol =>
                                vol.id === item.id ? { ...vol, quantity: q } : vol
                              )
                            );
                          }
                        }}
                      />
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: vol.quantity + 1 }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <PlusIcon size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/** Quarto **/}
            <div className="flex flex-col gap-12 w-full p-4 border border-primary-900 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-base">Quarto</span>
                <button
                  className="flex items-center gap-3 bg-white hover:bg-foreground px-3 py-1 rounded border border-red-600 text-red-600 cursor-pointer"
                  onClick={() => handleClearCategory('quarto')}
                >
                  <Trash size={16} />
                  Limpar
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {bedRoomVolumes.map(item => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <span className="text-sm font-semibold">{item.name}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: Math.max(0, vol.quantity - 1) }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        className="w-full px-2 py-1 border border-gray-300 rounded"
                        value={item.quantity}
                        onChange={e => {
                          const q = parseInt(e.target.value, 10);
                          if (!isNaN(q) && q >= 0) {
                            setChartCalculator(prev =>
                              prev.map(vol =>
                                vol.id === item.id ? { ...vol, quantity: q } : vol
                              )
                            );
                          }
                        }}
                      />
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: vol.quantity + 1 }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <PlusIcon size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/** Cozinha **/}
            <div className="flex flex-col gap-12 w-full p-4 border border-primary-900 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-base">Cozinha</span>
                <button
                  className="flex items-center gap-3 bg-white hover:bg-foreground px-3 py-1 rounded border border-red-600 text-red-600 cursor-pointer"
                  onClick={() => handleClearCategory('cozinha')}
                >
                  <Trash size={16} />
                  Limpar
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {kitchenVolumes.map(item => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <span className="text-sm font-semibold">{item.name}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: Math.max(0, vol.quantity - 1) }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        className="w-full px-2 py-1 border border-gray-300 rounded"
                        value={item.quantity}
                        onChange={e => {
                          const q = parseInt(e.target.value, 10);
                          if (!isNaN(q) && q >= 0) {
                            setChartCalculator(prev =>
                              prev.map(vol =>
                                vol.id === item.id ? { ...vol, quantity: q } : vol
                              )
                            );
                          }
                        }}
                      />
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: vol.quantity + 1 }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <PlusIcon size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/** Escritório **/}
            <div className="flex flex-col gap-12 w-full p-4 border border-primary-900 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-base">Escritório</span>
                <button
                  className="flex items-center gap-3 bg-white hover:bg-foreground px-3 py-1 rounded border border-red-600 text-red-600 cursor-pointer"
                  onClick={() => handleClearCategory('escritorio')}
                >
                  <Trash size={16} />
                  Limpar
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {officeVolumes.map(item => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <span className="text-sm font-semibold">{item.name}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: Math.max(0, vol.quantity - 1) }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        className="w-full px-2 py-1 border border-gray-300 rounded"
                        value={item.quantity}
                        onChange={e => {
                          const q = parseInt(e.target.value, 10);
                          if (!isNaN(q) && q >= 0) {
                            setChartCalculator(prev =>
                              prev.map(vol =>
                                vol.id === item.id ? { ...vol, quantity: q } : vol
                              )
                            );
                          }
                        }}
                      />
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: vol.quantity + 1 }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <PlusIcon size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/** Diversos **/}
            <div className="flex flex-col gap-12 w-full p-4 border border-primary-900 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-base">Diversos</span>
                <button
                  className="flex items-center gap-3 bg-white hover:bg-foreground px-3 py-1 rounded border border-red-600 text-red-600 cursor-pointer"
                  onClick={() => handleClearCategory('diversos')}
                >
                  <Trash size={16} />
                  Limpar
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {othersVolumes.map(item => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <span className="text-sm font-semibold">{item.name}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: Math.max(0, vol.quantity - 1) }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        className="w-full px-2 py-1 border border-gray-300 rounded"
                        value={item.quantity}
                        onChange={e => {
                          const q = parseInt(e.target.value, 10);
                          if (!isNaN(q) && q >= 0) {
                            setChartCalculator(prev =>
                              prev.map(vol =>
                                vol.id === item.id ? { ...vol, quantity: q } : vol
                              )
                            );
                          }
                        }}
                      />
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: vol.quantity + 1 }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <PlusIcon size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>


            {/** Embalagens **/}
            <div className="flex flex-col gap-12 w-full p-4 border border-primary-900 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-base">Embalagens</span>
                <button
                  className="flex items-center gap-3 bg-white hover:bg-foreground px-3 py-1 rounded border border-red-600 text-red-600 cursor-pointer"
                  onClick={() => handleClearCategory('embalagens')}
                >
                  <Trash size={16} />
                  Limpar
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {packagingVolumes.map(item => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <span className="text-sm font-semibold">{item.name}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: Math.max(0, vol.quantity - 1) }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        className="w-full px-2 py-1 border border-gray-300 rounded"
                        value={item.quantity}
                        onChange={e => {
                          const q = parseInt(e.target.value, 10);
                          if (!isNaN(q) && q >= 0) {
                            setChartCalculator(prev =>
                              prev.map(vol =>
                                vol.id === item.id ? { ...vol, quantity: q } : vol
                              )
                            );
                          }
                        }}
                      />
                      <button
                        onClick={() =>
                          setChartCalculator(prev =>
                            prev.map(vol =>
                              vol.id === item.id
                                ? { ...vol, quantity: vol.quantity + 1 }
                                : vol
                            )
                          )
                        }
                        className="p-2 bg-gray-200 rounded hover:bg-gray-300 cursor-pointer"
                      >
                        <PlusIcon size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4
                          items-center
                          bg-primary-900
                          p-6
                          rounded-lg
                          w-full
                          md:max-w-[350px]
                          md:sticky
                          md:top-20
                          md:self-start">
            <h2 className="text-xl font-semibold text-white text-center">
              Você precisará de:
            </h2>
            <span className="text-4xl font-bold text-white text-center">
              {totalSize.toFixed(2)} m²
            </span>
            <Button
              label="Solicitar Orçamento"
              icon={<WhatsAppIcon className="text-white h-5 w-5" />}
              href={`https://api.whatsapp.com/send?phone=557199643380&text=${encodeURIComponent(message)}`}
              target="_blank"
              color="green"
            />
          </div>
        </>
      )}
    </div>
  );
}

