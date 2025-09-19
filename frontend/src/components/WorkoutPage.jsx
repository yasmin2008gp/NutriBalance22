import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, 
  Clock, 
  Dumbbell, 
  Heart, 
  Apple,
  Filter,
  Star,
  ArrowLeft,
  Zap,
  Target,
  Play
} from "lucide-react";
import { mockWorkouts } from "../data/mock";

const WorkoutPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [selectedDifficulty, setSelectedDifficulty] = useState("todas");
  const [favorites, setFavorites] = useState([]);

  const filteredWorkouts = mockWorkouts.filter(workout => {
    const matchesSearch = workout.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workout.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "todos" || 
                           workout.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesDifficulty = selectedDifficulty === "todas" ||
                             workout.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const toggleFavorite = (workoutId) => {
    setFavorites(prev => 
      prev.includes(workoutId) 
        ? prev.filter(id => id !== workoutId)
        : [...prev, workoutId]
    );
  };

  const categories = [
    { id: "todos", label: "Todos" },
    { id: "funcional", label: "Funcional" },
    { id: "cardio", label: "Cardio" },
    { id: "força", label: "Força" },
    { id: "mobilidade", label: "Mobilidade" },
    { id: "core", label: "Core" }
  ];

  const difficulties = [
    { id: "todas", label: "Todas" },
    { id: "iniciante", label: "Iniciante" },
    { id: "intermediário", label: "Intermediário" },
    { id: "avançado", label: "Avançado" }
  ];

  const getDifficultyColor = (difficulty) => {
    switch(difficulty.toLowerCase()) {
      case "iniciante": return "bg-green-100 text-green-700";
      case "intermediário": return "bg-yellow-100 text-yellow-700";
      case "avançado": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-green-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2">
                <ArrowLeft className="h-5 w-5 text-green-600" />
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-2 rounded-full">
                  <Apple className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  VitaNutri
                </h1>
              </Link>
            </div>
            <nav className="hidden md:flex space-x-6">
              <Link to="/" className="text-green-700 hover:text-green-600 transition-colors duration-200">
                Início
              </Link>
              <Link to="/receitas" className="text-green-700 hover:text-green-600 transition-colors duration-200">
                Receitas
              </Link>
              <Link to="/treinos" className="text-green-600 font-semibold">
                Treinos
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Rotinas de <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">Treino</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Exercícios personalizados para todos os níveis, focados em força, resistência e bem-estar
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Buscar treinos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 border-green-200 focus:border-green-500"
                />
              </div>
              <Button variant="outline" className="h-12 px-6 border-green-200 text-green-600 hover:bg-green-50">
                <Filter className="mr-2 h-5 w-5" />
                Filtros
              </Button>
            </div>

            {/* Category and Difficulty Filters */}
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Categoria:</p>
                <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
                  <TabsList className="grid grid-cols-6 max-w-3xl bg-green-50 p-1 rounded-full h-12">
                    {categories.map((category) => (
                      <TabsTrigger 
                        key={category.id}
                        value={category.id}
                        className="rounded-full text-sm data-[state=active]:bg-white data-[state=active]:text-green-600 data-[state=active]:shadow-sm"
                      >
                        {category.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Dificuldade:</p>
                <Tabs value={selectedDifficulty} onValueChange={setSelectedDifficulty} className="w-full">
                  <TabsList className="grid grid-cols-4 max-w-lg bg-green-50 p-1 rounded-full h-12">
                    {difficulties.map((difficulty) => (
                      <TabsTrigger 
                        key={difficulty.id}
                        value={difficulty.id}
                        className="rounded-full text-sm data-[state=active]:bg-white data-[state=active]:text-green-600 data-[state=active]:shadow-sm"
                      >
                        {difficulty.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workouts Grid */}
      <section className="pb-16 px-4">
        <div className="container mx-auto">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-gray-600">
              {filteredWorkouts.length} treinos encontrados
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredWorkouts.map((workout) => (
              <Card key={workout.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-3 rounded-full">
                        <Dumbbell className="h-8 w-8 text-green-600" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-green-800 group-hover:text-green-600 transition-colors">
                          {workout.name}
                        </CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{workout.duration}</span>
                          </span>
                          <Badge className={getDifficultyColor(workout.difficulty)}>
                            {workout.difficulty}
                          </Badge>
                          <Badge variant="outline" className="border-green-200 text-green-700">
                            {workout.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-2 hover:bg-green-50"
                      onClick={() => toggleFavorite(workout.id)}
                    >
                      <Heart 
                        className={`h-5 w-5 ${
                          favorites.includes(workout.id) 
                            ? 'fill-red-500 text-red-500' 
                            : 'text-gray-400'
                        }`} 
                      />
                    </Button>
                  </div>
                  
                  <CardDescription className="text-gray-600 mb-4">
                    {workout.description}
                  </CardDescription>

                  {/* Exercise List */}
                  <Card className="mb-4">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-green-800 flex items-center">
                        <Target className="h-4 w-4 mr-2" />
                        Exercícios:
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        {workout.exercises.slice(0, 4).map((exercise, index) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                            <span className="text-sm font-medium text-gray-700">{exercise.name}</span>
                            <div className="flex items-center space-x-2">
                              <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                                {exercise.reps}
                              </Badge>
                              {exercise.rest && (
                                <span className="text-xs text-gray-500">
                                  {exercise.rest} descanso
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                        {workout.exercises.length > 4 && (
                          <p className="text-sm text-green-600 font-medium text-center">
                            +{workout.exercises.length - 4} exercícios
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Equipment and Benefits */}
                  <div className="grid grid-cols-1 gap-4 mb-4">
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Equipamentos:</p>
                      <div className="flex flex-wrap gap-1">
                        {workout.equipment.map((item, index) => (
                          <Badge key={index} variant="outline" className="text-xs border-green-200 text-green-600">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Benefícios:</p>
                      <div className="flex flex-wrap gap-1">
                        {workout.benefits.slice(0, 2).map((benefit, index) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-emerald-100 text-emerald-700">
                            {benefit}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white transition-all duration-300">
                    <Play className="mr-2 h-4 w-4" />
                    Iniciar Treino
                  </Button>
                </CardHeader>
              </Card>
            ))}
          </div>

          {filteredWorkouts.length === 0 && (
            <div className="text-center py-16">
              <Dumbbell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Nenhum treino encontrado
              </h3>
              <p className="text-gray-500">
                Tente ajustar seus filtros de busca
              </p>
            </div>
          )}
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

export default WorkoutPage;