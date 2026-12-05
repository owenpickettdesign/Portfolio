import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ProjectDetail } from './components/ProjectDetail';
import { PhotoDetail } from './components/PhotoDetail';
import { VideoDetail } from './components/VideoDetail';
import { DesignDetail } from './components/DesignDetail';
import { Blog, EventCoverage, EventDetail } from './components/Blog';
import { SiteFooter } from './components/SiteFooter';

export type Page =
  | 'home'
  | 'work'
  | 'video'
  | 'events'
  | 'photography'
  | 'design'
  | 'eventdetail'
  | 'about'
  | 'blog'
  | 'contact'
  | 'project'
  | 'photo'
  | 'videodetail'
  | 'designdetail';

function App() {
  const [page, setPage] = useState<Page>('home');
  const [projectId, setProjectId] = useState<number | null>(null);
  const [photoCollectionId, setPhotoCollectionId] = useState<number | null>(null);
  const [videoCollectionId, setVideoCollectionId] = useState<number | null>(null);
  const [designCollectionId, setDesignCollectionId] = useState<number | null>(null);
  const [workReturnTab, setWorkReturnTab] = useState<'all' | 'video' | 'photo' | 'design'>('all');

  const navigate = (p: Page, id?: number, fromBack = false) => {
    window.scrollTo(0, 0);
    setPage(p);
    if (id !== undefined) {
      if (p === 'project') setProjectId(id);
      if (p === 'photo') { setPhotoCollectionId(id); setWorkReturnTab('photo'); }
      if (p === 'videodetail') { setVideoCollectionId(id); setWorkReturnTab('video'); }
      if (p === 'designdetail') { setDesignCollectionId(id); setWorkReturnTab('design'); }
    }
    if (p === 'work' && !fromBack) setWorkReturnTab('all');
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navigation currentPage={page} onNavigate={navigate} />
      <AnimatePresence mode="wait">
        <motion.div
          key={page === 'project' ? `project-${projectId}` : page === 'photo' ? `photo-${photoCollectionId}` : page === 'videodetail' ? `video-${videoCollectionId}` : page === 'designdetail' ? `design-${designCollectionId}` : page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {page === 'home'        && <Hero />}
          {page === 'work'        && <Work onNavigateProject={(id) => navigate('project', id)} onNavigatePhoto={(id) => navigate('photo', id)} onNavigateVideo={(id) => navigate('videodetail', id)} onNavigateDesign={(id) => navigate('designdetail', id)} initialCategory={workReturnTab} />}
          {page === 'video'       && <Work initialCategory="video" />}
          {page === 'events'      && <EventCoverage onNavigateEvent={() => navigate('eventdetail')} />}
          {page === 'eventdetail' && <EventDetail onBack={() => navigate('events')} />}
          {page === 'photography' && <Work initialCategory="photo" />}
          {page === 'design'      && <Work initialCategory="design" />}
          {page === 'about'       && <About />}
          {page === 'blog'        && <Blog />}
          {page === 'contact'     && <Contact />}
          {page === 'project'     && <ProjectDetail projectId={projectId} onBack={() => navigate('work', undefined, true)} />}
          {page === 'photo'       && <PhotoDetail collectionId={photoCollectionId} onBack={() => navigate('work', undefined, true)} />}
          {page === 'videodetail'  && <VideoDetail collectionId={videoCollectionId} onBack={() => navigate('work', undefined, true)} />}
          {page === 'designdetail' && <DesignDetail collectionId={designCollectionId} onBack={() => navigate('work', undefined, true)} />}
        </motion.div>
      </AnimatePresence>
      {page !== 'home' && <SiteFooter onNavigate={navigate} />}
    </div>
  );
}

export default App;
