import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, ChevronLeft, ChevronRight, Heart, MessageCircle, Bookmark, TrendingUp, Users, Play } from 'lucide-react';
import marymountVolleyballExcellence from '../../imports/Marymount_Volleyball_Excellence.jpg';
import marymountInfographic from '../../imports/Marymount_Infographic.jpg';
import img11 from "figma:asset/d0816025e9b1c880f3d72edc99e80863edb030f2.webp";
import img12 from "figma:asset/12c7523c852ffbe0d43b12bc40225fb42483fd0b.webp";
import sxswCover from "figma:asset/d259e0d8b34796c16f137f1632a5de8ea8eeb30a.webp";
import sxswSchedule from "figma:asset/e4f7d0fc490558d2cd07aef783d4f9a10320f410.webp";
import sxswMaracas from "figma:asset/fed9f1b4bd6a2be1c636e53589615c3092c01fbf.webp";
import sxswFAQ from "figma:asset/e8d626c541065a31c53c61755a2423de6fda4623.webp";
import sxswBack from "figma:asset/52536f434f941c180fe8600a72388f64b255ca97.webp";
import snowguyVideo1 from "figma:asset/40c14c2809429fd780623652befbbeed9ede2454.png";
import snowguyVideo2 from "figma:asset/8fdf005fc3b31170c61bcbebbce6b9fc60572ee2.png";
import snowguyProfile from "figma:asset/36c11e78ab74a693846102f842480f039343c4a8.webp";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  videoUrl?: string;
}

interface ProjectGroup {
  id: string;
  title: string;
  description: string;
  color: string;
  projects: Project[];
  thumbnail: string;
  featured?: boolean;
}

const projectGroups: ProjectGroup[] = [
  {
    id: 'social-media',
    title: '@justasnowguy',
    description: 'Self-started brand built from scratch — 65k+ followers, viral content, and proof that I can market anything I care about.',
    color: 'from-cyan-500 to-blue-600',
    thumbnail: snowguyProfile,
    featured: true,
    projects: [
      {
        id: 22,
        title: 'Brand Growth & Metrics',
        description: 'Self-started brand testing my marketing skills in skiing/snowboarding. Grew to 65k+ followers through strategic content and authentic community engagement.',
        image: snowguyProfile,
      },
      {
        id: 20,
        title: '@justasnowguy Content Creation',
        description: 'Self-started brand testing my marketing skills in skiing/snowboarding. Grew to 65k+ followers through strategic content and authentic community engagement.',
        image: snowguyVideo1,
        videoUrl: 'https://player.vimeo.com/video/1149461113',
      },
      {
        id: 21,
        title: 'Viral Winter Sports Content',
        description: 'Self-started brand testing my marketing skills in skiing/snowboarding. Grew to 65k+ followers through strategic content and authentic community engagement.',
        image: snowguyVideo2,
        videoUrl: 'https://player.vimeo.com/video/1149464708',
      },
      {
        id: 30,
        title: 'Winter Action Sports',
        description: 'Showcasing dynamic winter sports content that resonates with the skiing and snowboarding community.',
        image: 'https://vumbnail.com/1175522779.jpg',
        videoUrl: 'https://player.vimeo.com/video/1175522779',
      },
    ],
  },
  {
    id: 'brand-print',
    title: 'Brand & Print Design',
    description: 'Bold posters, brand campaigns, and logo work — from Nike campaigns to original design studies and identity systems',
    color: 'from-purple-600 to-pink-600',
    thumbnail: img7,
    projects: [
      {
        id: 3,
        title: 'Marymount University Infographic Poster',
        description: 'Large-format informational poster showcasing university statistics and demographics with clear visual hierarchy for display',
        image: marymountInfographic,
      },
    ],
  },
  {
    id: 'sports-graphics',
    title: 'Sports Graphics',
    description: 'Dynamic athletic designs for Marymount University sports programs',
    color: 'from-orange-600 to-red-700',
    thumbnail: marymountVolleyballExcellence,
    projects: [
      {
        id: 2,
        title: 'Excellence Volleyball Feature',
        description: 'Multi-panel volleyball program feature highlighting team excellence with modern layout design',
        image: marymountVolleyballExcellence,
      },
    ],
  },
  {
    id: 'event-marketing',
    title: 'Event & Marketing Work',
    description: 'Client collateral and event design — real estate listings, promotional calendars, and a full SXSW festival guide',
    color: 'from-green-600 to-teal-600',
    thumbnail: sxswCover,
    projects: [
      {
        id: 13,
        title: 'SXSW Event Guide — Cover',
        description: 'Front cover featuring the iconic Texas State Capitol building with typographic design elements for the South by Southwest festival guide',
        image: sxswCover,
      },
{
        id: 15,
        title: 'SXSW Event Guide — Event Schedule',
        description: 'Comprehensive event schedule with clear information hierarchy and easy-to-read typography for festival attendees',
        image: sxswSchedule,
      },
      {
        id: 16,
        title: 'SXSW Event Guide — DIY Maracas',
        description: 'Creative instructional page teaching attendees how to make handmade maracas with bold typographic maraca illustration',
        image: sxswMaracas,
      },
      {
        id: 17,
        title: 'SXSW Event Guide — FAQs',
        description: 'Frequently asked questions page with SXSW branding, covering age restrictions, credentials, shuttles, and food recommendations',
        image: sxswFAQ,
      },
      {
        id: 18,
        title: 'SXSW Event Guide — Back Cover',
        description: 'Back cover featuring the Texas State Capitol with text overlay creating depth and visual interest',
        image: sxswBack,
      },
      {
        id: 12,
        title: 'Just Listed Sign — Copley',
        description: 'Just Listed marketing material for 4541 Hillside Dr, Copley — $545,000 property featuring interior shots',
        image: img12,
      },
      {
        id: 11,
        title: 'Sold Property Listing — Akron',
        description: 'Sold listing graphic for 1080 Top of The Hill Rd, Akron OH, $1,195,000 — luxury home marketing',
        image: img11,
      },
    ],
  },
];

interface ProjectsGalleryProps {
  selectedProject: { groupId: string; projectIndex: number } | null;
  onProjectChange: (project: { groupId: string; projectIndex: number } | null) => void;
}

export function ProjectsGallery({ selectedProject, onProjectChange }: ProjectsGalleryProps) {
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  useEffect(() => {
    if (selectedProject) {
      setSelectedGroup(selectedProject.groupId);
      setCurrentProjectIndex(selectedProject.projectIndex);
    }
  }, [selectedProject]);

  const activeGroup = projectGroups.find(g => g.id === selectedGroup);

  const handleGroupClick = (groupId: string) => {
    setSelectedGroup(groupId);
    setCurrentProjectIndex(0);
    onProjectChange(null);
  };

  const handleBack = () => {
    setSelectedGroup(null);
    setCurrentProjectIndex(0);
    onProjectChange(null);
  };

  const handleNext = () => {
    if (activeGroup && currentProjectIndex < activeGroup.projects.length - 1) {
      setCurrentProjectIndex(currentProjectIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentProjectIndex > 0) {
      setCurrentProjectIndex(currentProjectIndex - 1);
    }
  };

  const featuredGroup = projectGroups.find(g => g.featured);
  const regularGroups = projectGroups.filter(g => !g.featured);

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {!selectedGroup ? (
            <motion.div
              key="groups"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="mb-4 text-white">Featured Projects</h2>
                <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto px-4">
                  Explore my work organized by category. Click any collection to see individual projects.
                </p>
              </motion.div>

              {featuredGroup && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  onClick={() => handleGroupClick(featuredGroup.id)}
                  className="group relative bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl cursor-pointer border border-cyan-500/40 hover:border-cyan-400/70 transition-colors mb-8"
                >
                  <div className="flex flex-col lg:flex-row">
                    <div className="relative lg:w-1/2 h-64 lg:h-80 overflow-hidden flex-shrink-0">
                      <div className="transition-transform duration-500 group-hover:scale-105 h-full">
                        <ImageWithFallback
                          src={featuredGroup.thumbnail}
                          alt={featuredGroup.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-800 hidden lg:block" />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-800 to-transparent lg:hidden" />
                    </div>

                    <div className="relative p-8 lg:p-10 flex flex-col justify-center lg:w-1/2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/20 border border-cyan-500/40 rounded-full text-cyan-400 text-sm mb-4 w-fit">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Featured Project
                      </div>

                      <h3 className="text-3xl sm:text-4xl text-white mb-3 group-hover:text-cyan-300 transition-colors">
                        @justasnowguy
                      </h3>
                      <p className="text-gray-300 text-base sm:text-lg mb-6 leading-relaxed">
                        {featuredGroup.description}
                      </p>

                      <div className="flex gap-6 mb-8">
                        <div className="flex flex-col">
                          <span className="text-2xl text-white">65k+</span>
                          <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                            <Users className="w-3 h-3" /> Followers
                          </span>
                        </div>
                        <div className="w-px bg-gray-700" />
                        <div className="flex flex-col">
                          <span className="text-2xl text-white">73.1K</span>
                          <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                            <Heart className="w-3 h-3 text-red-400" /> Likes (top post)
                          </span>
                        </div>
                        <div className="w-px bg-gray-700" />
                        <div className="flex flex-col">
                          <span className="text-2xl text-white">4</span>
                          <span className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                            <Play className="w-3 h-3" /> Videos
                          </span>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full w-fit group-hover:shadow-lg group-hover:shadow-cyan-500/25 transition-shadow">
                        Explore Collection
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {regularGroups.map((group, index) => (
                  <motion.div
                    key={group.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    onClick={() => handleGroupClick(group.id)}
                    className="group relative bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl cursor-pointer border border-gray-700 hover:border-gray-500 transition-colors"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <div className="transition-transform duration-500 group-hover:scale-105 h-full">
                        <ImageWithFallback
                          src={group.thumbnail}
                          alt={group.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className={`absolute inset-0 bg-gradient-to-br ${group.color} opacity-0 group-hover:opacity-75 transition-opacity duration-300 flex items-center justify-center`}>
                        <div className="text-white text-center scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200">
                          <p className="text-base">Click to Explore</p>
                          <p className="text-2xl mt-1">{group.projects.length} Projects</p>
                        </div>
                      </div>
                      <div className="absolute top-3 right-3 px-3 py-1 bg-gray-900/90 backdrop-blur-sm rounded-full border border-gray-700">
                        <span className="text-white text-sm">{group.projects.length} {group.projects.length === 1 ? 'Project' : 'Projects'}</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="mb-1 text-white group-hover:text-blue-400 transition-colors">
                        {group.title}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-2">
                        {group.description}
                      </p>
                    </div>
                    <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${group.color} w-0 group-hover:w-full transition-all duration-300`} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBack}
                className="flex items-center gap-2 mb-8 px-6 py-3 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors border border-gray-700"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Collections
              </motion.button>

              {activeGroup && (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                  >
                    <div className={`inline-block px-6 py-2 bg-gradient-to-r ${activeGroup.color} rounded-full mb-4`}>
                      <span className="text-white">{activeGroup.title}</span>
                    </div>
                    <h2 className="mb-4 text-white px-4">
                      {activeGroup.projects[currentProjectIndex].title}
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto px-4">
                      {activeGroup.projects[currentProjectIndex].description}
                    </p>
                    <div className="mt-4 text-gray-400">
                      Project {currentProjectIndex + 1} of {activeGroup.projects.length}
                    </div>
                  </motion.div>

                  <motion.div
                    key={currentProjectIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="max-w-4xl mx-auto mb-8"
                  >
                    <div className="relative bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
                      {activeGroup.projects[currentProjectIndex].videoUrl ? (
                        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                          <iframe
                            src={`${activeGroup.projects[currentProjectIndex].videoUrl}?h=ec&autoplay=1&loop=1&title=0&byline=0&portrait=0`}
                            className="absolute top-0 left-0 w-full h-full"
                            frameBorder="0"
                            allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                            allowFullScreen
                            title="@justasnowguy Content"
                          />
                        </div>
                      ) : (
                        <ImageWithFallback
                          src={activeGroup.projects[currentProjectIndex].image}
                          alt={activeGroup.projects[currentProjectIndex].title}
                          className="w-full h-full object-contain max-h-[60vh]"
                        />
                      )}

                      {activeGroup.id === 'social-media' && currentProjectIndex === 1 && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-auto sm:max-w-xs bg-black/80 backdrop-blur-md rounded-2xl p-6 border border-white/10"
                        >
                          <div className="flex items-center justify-between gap-6">
                            <div className="flex flex-col items-center gap-1">
                              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                              <span className="text-white">73.1K</span>
                              <span className="text-xs text-gray-400">Likes</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                              <MessageCircle className="w-5 h-5 text-blue-400" />
                              <span className="text-white">245</span>
                              <span className="text-xs text-gray-400">Comments</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                              <Bookmark className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                              <span className="text-white">9,218</span>
                              <span className="text-xs text-gray-400">Saves</span>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {activeGroup.id === 'social-media' && currentProjectIndex === 2 && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-auto sm:max-w-xs bg-black/80 backdrop-blur-md rounded-2xl p-6 border border-white/10"
                        >
                          <div className="flex items-center justify-between gap-6">
                            <div className="flex flex-col items-center gap-1">
                              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                              <span className="text-white">69.3K</span>
                              <span className="text-xs text-gray-400">Likes</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                              <MessageCircle className="w-5 h-5 text-blue-400" />
                              <span className="text-white">315</span>
                              <span className="text-xs text-gray-400">Comments</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                              <Bookmark className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                              <span className="text-white">10.1K</span>
                              <span className="text-xs text-gray-400">Saves</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>

                  <div className="flex items-center justify-center gap-6 mb-8">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handlePrevious}
                      disabled={currentProjectIndex === 0}
                      className={`p-4 rounded-full ${
                        currentProjectIndex === 0
                          ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                          : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                      } transition-all`}
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </motion.button>

                    <div className="flex gap-2">
                      {activeGroup.projects.map((_, idx) => (
                        <motion.button
                          key={idx}
                          whileHover={{ scale: 1.2 }}
                          onClick={() => setCurrentProjectIndex(idx)}
                          className={`w-3 h-3 rounded-full transition-all ${
                            idx === currentProjectIndex
                              ? 'bg-gradient-to-r from-blue-600 to-purple-600 w-8'
                              : 'bg-gray-700 hover:bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleNext}
                      disabled={currentProjectIndex === activeGroup.projects.length - 1}
                      className={`p-4 rounded-full ${
                        currentProjectIndex === activeGroup.projects.length - 1
                          ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                          : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                      } transition-all`}
                    >
                      <ChevronRight className="w-6 h-6" />
                    </motion.button>
                  </div>

                  <div className="flex gap-4 justify-center overflow-x-auto pb-4">
                    {activeGroup.projects.map((project, idx) => (
                      <motion.div
                        key={project.id}
                        whileHover={{ scale: 1.05 }}
                        onClick={() => setCurrentProjectIndex(idx)}
                        className={`flex-shrink-0 w-32 h-40 rounded-lg overflow-hidden cursor-pointer border-4 transition-all ${
                          idx === currentProjectIndex
                            ? 'border-blue-500 shadow-lg'
                            : 'border-gray-700 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {!selectedGroup && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
              Learn About Me
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
