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
  ChefHat, 
  Heart, 
  Apple,
  Filter,
  Star,
  ArrowLeft
} from "lucide-react";
import { mockRecipes } from "../data/mock";

const RecipePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todas");
  const [favorites, setFavorites] = useState([]);

  const filteredRecipes = mockRecipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "todas" || 
                           recipe.macros.some(macro => 
                             macro.toLowerCase().includes(selectedCategory.toLowerCase())
                           );
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (recipeId) => {
    setFavorites(prev => 
      prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const categories = [
    { id: "todas", label: "Todas" },
    { id: "carboidratos", label: "Carboidratos" },
    { id: "proteínas", label: "Proteínas" },
    { id: "gorduras", label: "Gorduras Saudáveis" },
    { id: "vitaminas", label: "Vitaminas" }
  ];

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
              <Link to="/receitas" className="text-green-600 font-semibold">
                Receitas
              </Link>
              <Link to="/treinos" className="text-green-700 hover:text-green-600 transition-colors duration-200">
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
              Receitas <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">Nutritivas</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubra pratos equilibrados ricos em macronutrientes para uma alimentação saudável e saborosa
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Buscar receitas..."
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

            {/* Category Tabs */}
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
              <TabsList className="grid grid-cols-5 max-w-2xl mx-auto bg-green-50 p-1 rounded-full h-12">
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
        </div>
      </section>

      {/* Recipes Grid */}
      <section className="pb-16 px-4">
        <div className="container mx-auto">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-gray-600">
              {filteredRecipes.length} receitas encontradas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <Card key={recipe.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center relative">
                  <ChefHat className="h-16 w-16 text-green-500" />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2 p-2 hover:bg-white/80"
                    onClick={() => toggleFavorite(recipe.id)}
                  >
                    <Heart 
                      className={`h-5 w-5 ${
                        favorites.includes(recipe.id) 
                          ? 'fill-red-500 text-red-500' 
                          : 'text-gray-400'
                      }`} 
                    />
                  </Button>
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
                  
                  <CardDescription className="text-sm mb-3">
                    {recipe.description}
                  </CardDescription>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {recipe.macros.map((macro, index) => (
                      <Badge key={index} variant="secondary" className="bg-green-100 text-green-700 text-xs">
                        {macro}
                      </Badge>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Calorias</p>
                      <p className="font-semibold text-green-700">{recipe.calories}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Dificuldade</p>
                      <p className="font-semibold text-green-700">{recipe.difficulty}</p>
                    </div>
                  </div>

                  <Card className="mb-4">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-green-800">Ingredientes:</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <ul className="text-sm text-gray-600 space-y-1">
                        {recipe.ingredients.slice(0, 3).map((ingredient, index) => (
                          <li key={index} className="flex items-center">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                            {ingredient}
                          </li>
                        ))}
                        {recipe.ingredients.length > 3 && (
                          <li className="text-green-600 font-medium">
                            +{recipe.ingredients.length - 3} ingredientes
                          </li>
                        )}
                      </ul>
                    </CardContent>
                  </Card>

                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white transition-all duration-300">
                    Ver Receita Completa
                  </Button>
                </CardHeader>
              </Card>
            ))}
          </div>

          {filteredRecipes.length === 0 && (
            <div className="text-center py-16">
              <ChefHat className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Nenhuma receita encontrada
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

export default RecipePage;