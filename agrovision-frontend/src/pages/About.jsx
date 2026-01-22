import { Leaf, Target, Lightbulb, Microscope, TrendingUp, Users, Award, Database, Code, Server } from 'lucide-react';
import { SiReact, SiTailwindcss, SiPython, SiTensorflow } from 'react-icons/si';

function About() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-agro-50 via-white to-green-50">
			{/* Hero Section */}
			<div className="relative overflow-hidden bg-gradient-to-r from-agro-600 to-agro-500 text-white py-20">
				<div className="absolute inset-0 opacity-10">
					<div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
					<div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-700"></div>
				</div>
				<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
					<div className="flex items-center justify-center mb-6">
						<div className="p-4 bg-white/20 rounded-full backdrop-blur-sm animate-bounce">
							<Leaf className="w-16 h-16" />
						</div>
					</div>
					<h1 className="text-5xl md:text-6xl font-extrabold text-center mb-6">
						About AgroVision
					</h1>
					<p className="text-xl md:text-2xl text-center text-agro-100 max-w-3xl mx-auto">
						Empowering farmers with AI-driven agricultural intelligence for sustainable and profitable farming
					</p>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
				{/* Mission & Vision */}
				<div className="grid md:grid-cols-2 gap-8">
					<div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-agro-500 hover:shadow-2xl transition-shadow">
						<div className="flex items-center mb-4">
							<Target className="w-10 h-10 text-agro-600 mr-3" />
							<h2 className="text-3xl font-bold text-agro-800">Our Mission</h2>
						</div>
						<p className="text-gray-700 leading-relaxed">
							To revolutionize agriculture through artificial intelligence and data science, making advanced plant health diagnostics and smart farming solutions accessible to every farmer, regardless of their technical background or resources.
						</p>
					</div>

					<div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-green-500 hover:shadow-2xl transition-shadow">
						<div className="flex items-center mb-4">
							<Lightbulb className="w-10 h-10 text-green-600 mr-3" />
							<h2 className="text-3xl font-bold text-green-800">Our Vision</h2>
						</div>
						<p className="text-gray-700 leading-relaxed">
							A future where every farmer has instant access to expert agricultural knowledge, enabling sustainable farming practices, maximizing crop yields, and ensuring food security for generations to come.
						</p>
					</div>
				</div>

				{/* Problem Statement */}
				<div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-xl p-8 border-l-4 border-red-500">
					<h2 className="text-3xl font-bold text-red-800 mb-4">The Challenge</h2>
					<p className="text-gray-700 mb-4 leading-relaxed">
						Farmers worldwide face numerous challenges that threaten crop productivity and profitability:
					</p>
					<ul className="space-y-3 text-gray-700">
						<li className="flex items-start">
							<span className="text-red-500 font-bold mr-2">•</span>
							<span>Delayed disease detection leading to 20-40% crop losses annually</span>
						</li>
						<li className="flex items-start">
							<span className="text-red-500 font-bold mr-2">•</span>
							<span>Limited access to agricultural experts, especially in remote areas</span>
						</li>
						<li className="flex items-start">
							<span className="text-red-500 font-bold mr-2">•</span>
							<span>Uncertainty in crop selection and market price fluctuations</span>
						</li>
						<li className="flex items-start">
							<span className="text-red-500 font-bold mr-2">•</span>
							<span>Inefficient fertilizer usage leading to increased costs and environmental damage</span>
						</li>
					</ul>
				</div>

				{/* Solutions */}
				<div>
					<h2 className="text-4xl font-bold text-center text-agro-800 mb-12">Our Solutions</h2>
					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
						<div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-blue-500">
							<Microscope className="w-12 h-12 text-blue-600 mb-4" />
							<h3 className="text-xl font-bold text-gray-800 mb-2">Disease Detection</h3>
							<p className="text-gray-600">AI-powered image analysis identifies 38+ plant diseases with 95% accuracy in seconds</p>
						</div>

						<div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-green-500">
							<Leaf className="w-12 h-12 text-green-600 mb-4" />
							<h3 className="text-xl font-bold text-gray-800 mb-2">Crop Recommendations</h3>
							<p className="text-gray-600">Data-driven suggestions for optimal crop selection based on soil, climate, and market prices</p>
						</div>

						<div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-purple-500">
							<Database className="w-12 h-12 text-purple-600 mb-4" />
							<h3 className="text-xl font-bold text-gray-800 mb-2">Fertilizer Management</h3>
							<p className="text-gray-600">Precise NPK recommendations with cost breakdown to optimize fertilizer usage</p>
						</div>

						<div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-yellow-500">
							<Users className="w-12 h-12 text-yellow-600 mb-4" />
							<h3 className="text-xl font-bold text-gray-800 mb-2">AI Assistant</h3>
							<p className="text-gray-600">24/7 agricultural chatbot providing instant answers to farming queries</p>
						</div>

						<div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-orange-500">
							<TrendingUp className="w-12 h-12 text-orange-600 mb-4" />
							<h3 className="text-xl font-bold text-gray-800 mb-2">Price Monitoring</h3>
							<p className="text-gray-600">Real-time market prices and profitability analysis for informed decision-making</p>
						</div>

						<div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-indigo-500">
							<Award className="w-12 h-12 text-indigo-600 mb-4" />
							<h3 className="text-xl font-bold text-gray-800 mb-2">Health Analytics</h3>
							<p className="text-gray-600">Track plant health trends over time with comprehensive history and reports</p>
						</div>
					</div>
				</div>

				{/* Technology Stack */}
				<div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-xl p-8">
					<h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Technology Stack</h2>
					<div className="grid md:grid-cols-2 gap-6">
						<div className="space-y-4">
							<h3 className="text-xl font-bold text-gray-700 mb-4">Frontend</h3>
							<div className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow">
								<SiReact className="w-8 h-8 text-cyan-500" />
								<div>
									<p className="font-semibold">React</p>
									<p className="text-sm text-gray-600">Modern UI library</p>
								</div>
							</div>
							<div className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow">
								<SiTailwindcss className="w-8 h-8 text-cyan-600" />
								<div>
									<p className="font-semibold">TailwindCSS</p>
									<p className="text-sm text-gray-600">Utility-first CSS framework</p>
								</div>
							</div>
						</div>

						<div className="space-y-4">
							<h3 className="text-xl font-bold text-gray-700 mb-4">Backend</h3>
							<div className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow">
								<SiPython className="w-8 h-8 text-blue-600" />
								<div>
									<p className="font-semibold">Flask + Python</p>
									<p className="text-sm text-gray-600">REST API server</p>
								</div>
							</div>
							<div className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow">
								<SiTensorflow className="w-8 h-8 text-orange-600" />
								<div>
									<p className="font-semibold">TensorFlow</p>
									<p className="text-sm text-gray-600">Deep learning models</p>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Dataset Sources */}
				<div className="bg-white rounded-2xl shadow-xl p-8">
					<h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Dataset Sources</h2>
					<div className="grid md:grid-cols-2 gap-6">
						<div className="border-l-4 border-green-500 pl-4">
							<h3 className="font-bold text-lg mb-2">PlantVillage Dataset</h3>
							<p className="text-gray-600">54,000+ images of healthy and diseased crop leaves for disease detection model training</p>
						</div>
						<div className="border-l-4 border-blue-500 pl-4">
							<h3 className="font-bold text-lg mb-2">Agmarknet Data</h3>
							<p className="text-gray-600">Real-time agricultural commodity prices from Indian government mandis</p>
						</div>
						<div className="border-l-4 border-purple-500 pl-4">
							<h3 className="font-bold text-lg mb-2">Soil & Climate Data</h3>
							<p className="text-gray-600">Comprehensive soil NPK and climate parameters for crop recommendations</p>
						</div>
						<div className="border-l-4 border-orange-500 pl-4">
							<h3 className="font-bold text-lg mb-2">Fertilizer Database</h3>
							<p className="text-gray-600">Crop-specific fertilizer requirements and cost estimation data</p>
						</div>
					</div>
				</div>

				{/* Achievements */}
				<div className="bg-gradient-to-br from-agro-50 to-green-50 rounded-2xl shadow-xl p-8">
					<h2 className="text-3xl font-bold text-center text-agro-800 mb-8">Key Achievements</h2>
					<div className="grid md:grid-cols-4 gap-6 text-center">
						<div>
							<div className="text-5xl font-extrabold text-agro-600 mb-2">54K+</div>
							<p className="text-gray-700 font-medium">Training Images</p>
						</div>
						<div>
							<div className="text-5xl font-extrabold text-green-600 mb-2">38</div>
							<p className="text-gray-700 font-medium">Disease Classes</p>
						</div>
						<div>
							<div className="text-5xl font-extrabold text-blue-600 mb-2">95%</div>
							<p className="text-gray-700 font-medium">Model Accuracy</p>
						</div>
						<div>
							<div className="text-5xl font-extrabold text-purple-600 mb-2">24/7</div>
							<p className="text-gray-700 font-medium">AI Assistance</p>
						</div>
					</div>
				</div>

				{/* Team */}
				<div>
					<h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Meet the Team</h2>
					<div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
						<div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
							<div className="w-24 h-24 bg-gradient-to-br from-agro-400 to-agro-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
								YM
							</div>
							<h3 className="text-2xl font-bold text-gray-800 mb-2">Yash Modha</h3>
							<p className="text-agro-600 font-semibold mb-2">AIML Engineer</p>
							<p className="text-gray-600">Full Stack Developer specializing in AI/ML and agricultural technology</p>
						</div>

						<div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
							<div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
								SP
							</div>
							<h3 className="text-2xl font-bold text-gray-800 mb-2">Shikhar Pandya</h3>
							<p className="text-green-600 font-semibold mb-2">AIML Engineer</p>
							<p className="text-gray-600">Full Stack Developer focused on machine learning and backend systems</p>
						</div>
					</div>
				</div>

				{/* Footer */}
				<div className="bg-gradient-to-r from-agro-600 to-agro-500 rounded-2xl shadow-xl p-8 text-white text-center">
					<h3 className="text-2xl font-bold mb-4">Join the Agricultural Revolution</h3>
					<p className="text-agro-100 mb-6 max-w-2xl mx-auto">
						AgroVision is committed to empowering farmers with cutting-edge technology, driving sustainable practices, and ensuring food security for future generations.
					</p>
					<div className="flex flex-wrap justify-center gap-4 text-sm">
						<span className="px-4 py-2 bg-white/20 rounded-full">© 2025 AgroVision</span>
						<span className="px-4 py-2 bg-white/20 rounded-full">Open Source</span>
						<span className="px-4 py-2 bg-white/20 rounded-full">Made with ❤️ for Farmers</span>
					</div>
				</div>
			</div>
		</div>
	);
}

export default About;
