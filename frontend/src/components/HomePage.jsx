import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Utensils, 
  Dumbbell, 
  Heart, 
  Clock, 
  Users, 
  Star,
  ChefHat,
  Activity,
  Apple,
  Zap
} from "lucide-react";
import { mockRecipes, mockWorkouts, mockTips, mockTestimonials } from "../data/mock";

const HomePage = () => {
  const [activeTab, setActiveTab] = useState("receitas");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-green-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-full">
                <Apple className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                VitaNutri
              </h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <Link to="/" className="text-green-700 hover:text-green-600 transition-colors duration-200">
                Início
              </Link>
              <Link to="/receitas" className="text-green-700 hover:text-green-600 transition-colors duration-200">
                Receitas
              </Link>
              <Link to="/treinos" className="text-green-700 hover:text-green-600 transition-colors duration-200">
                Treinos
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Transforme sua vida com
              <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent block">
                nutrição equilibrada
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Descubra receitas deliciosas ricas em macronutrientes, rotinas de treino personalizadas 
              e dicas nutricionais para uma vida mais saudável e equilibrada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105">
                <ChefHat className="mr-2 h-5 w-5" />
                Explorar Receitas
              </Button>
              <Button size="lg" variant="outline" className="border-green-500 text-green-600 hover:bg-green-50 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300">
                <Activity className="mr-2 h-5 w-5" />
                Ver Treinos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Tudo que você precisa para uma vida saudável
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ferramentas completas para transformar seus hábitos alimentares e de exercícios
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-green-100">
              <CardHeader className="text-center">
                <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Utensils className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-green-800">Receitas Nutritivas</CardTitle>
                <CardDescription>
                  Pratos equilibrados com carboidratos complexos, proteínas magras e gorduras saudáveis
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-green-100">
              <CardHeader className="text-center">
                <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Dumbbell className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-green-800">Treinos Personalizados</CardTitle>
                <CardDescription>
                  Rotinas de exercícios adaptadas para diferentes níveis e objetivos
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-green-100">
              <CardHeader className="text-center">
                <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-green-800">Acompanhamento</CardTitle>
                <CardDescription>
                  Monitore seu progresso e mantenha-se motivado na jornada saudável
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-12 bg-green-50 p-1 rounded-full">
              <TabsTrigger 
                value="receitas" 
                className="rounded-full data-[state=active]:bg-white data-[state=active]:text-green-600 data-[state=active]:shadow-sm"
              >
                Receitas
              </TabsTrigger>
              <TabsTrigger 
                value="treinos"
                className="rounded-full data-[state=active]:bg-white data-[state=active]:text-green-600 data-[state=active]:shadow-sm"
              >
                Treinos
              </TabsTrigger>
              <TabsTrigger 
                value="dicas"
                className="rounded-full data-[state=active]:bg-white data-[state=active]:text-green-600 data-[state=active]:shadow-sm"
              >
                Dicas
              </TabsTrigger>
            </TabsList>

            <TabsContent value="receitas">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockRecipes.slice(0, 6).map((recipe) => (
                  <Card key={recipe.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
                    <div className="aspect-video bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                      <ChefHat className="h-12 w-12 text-green-500" />
                    </div>
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-lg text-green-800 group-hover:text-green-600 transition-colors">
                          {recipe.name}
                        </CardTitle>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-500">{recipe.time}</span>
                        </div>
                      </div>
                      <CardDescription className="text-sm">
                        {recipe.description}
                      </CardDescription>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {recipe.macros.map((macro, index) => (
                          <Badge key={index} variant="secondary" className="bg-green-100 text-green-700 text-xs">
                            {macro}
                          </Badge>
                        ))}
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Link to="/receitas">
                  <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white">
                    Ver Todas as Receitas
                  </Button>
                </Link>
              </div>
            </TabsContent>

            <TabsContent value="treinos">
              <div className="grid md:grid-cols-2 gap-6">
                {mockWorkouts.slice(0, 4).map((workout) => (
                  <Card key={workout.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-2 rounded-full">
                          <Dumbbell className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <CardTitle className="text-green-800 group-hover:text-green-600 transition-colors">
                            {workout.name}
                          </CardTitle>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{workout.duration}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Zap className="h-4 w-4" />
                              <span>{workout.difficulty}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <CardDescription className="mb-3">
                        {workout.description}
                      </CardDescription>
                      <div className="space-y-2">
                        {workout.exercises.slice(0, 3).map((exercise, index) => (
                          <div key={index} className="flex justify-between items-center text-sm">
                            <span className="text-gray-700">{exercise.name}</span>
                            <span className="text-green-600 font-medium">{exercise.reps}</span>
                          </div>
                        ))}
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <Link to="/treinos">
                  <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white">
                    Ver Todos os Treinos
                  </Button>
                </Link>
              </div>
            </TabsContent>

            <TabsContent value="dicas">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockTips.map((tip) => (
                  <Card key={tip.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <CardHeader>
                      <div className="bg-gradient-to-r from-green-100 to-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mb-3">
                        <Heart className="h-6 w-6 text-green-600" />
                      </div>
                      <CardTitle className="text-green-800 group-hover:text-green-600 transition-colors">
                        {tip.title}
                      </CardTitle>
                      <CardDescription>
                        {tip.content}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              O que nossos usuários dizem
            </h3>
            <p className="text-gray-600">
              Histórias reais de transformação e sucesso
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {mockTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <Avatar>
                      <AvatarFallback className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-600">
                        {testimonial.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-green-800">{testimonial.name}</p>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-gray-700 italic">
                    "{testimonial.comment}"
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-green-100 py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-full">
                <Apple className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                VitaNutri
              </h4>
            </div>
            <p className="text-gray-600 text-center md:text-right">
              © 2025 VitaNutri. Transformando vidas através da nutrição equilibrada.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;