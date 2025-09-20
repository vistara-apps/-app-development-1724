import { create } from 'zustand'

const useDesignStore = create((set, get) => ({
  // User data
  user: {
    userId: null,
    email: '',
    firstName: '',
    lastName: '',
    backyardPhotoUrl: null,
    designPreferences: {},
  },
  
  // Current design
  currentDesign: {
    designId: null,
    firePitShape: 'circular',
    style: 'modern',
    materials: {
      base: 'stone',
      ring: 'steel',
      accent: 'none',
    },
    budget: 1500,
    renderUrl: null,
    materialList: [],
    installationGuide: null,
  },
  
  // UI state
  ui: {
    currentStep: 'upload', // upload, configure, render, purchase
    showModal: false,
    modalType: null,
    isGeneratingRender: false,
    showConfigPanel: true,
  },
  
  // Actions
  setUser: (userData) => set({ user: { ...get().user, ...userData } }),
  
  setDesignProperty: (property, value) => 
    set({ 
      currentDesign: { 
        ...get().currentDesign, 
        [property]: value 
      } 
    }),
  
  setMaterial: (materialType, value) =>
    set({
      currentDesign: {
        ...get().currentDesign,
        materials: {
          ...get().currentDesign.materials,
          [materialType]: value,
        },
      },
    }),
  
  setUIState: (property, value) =>
    set({
      ui: {
        ...get().ui,
        [property]: value,
      },
    }),
  
  generateRender: async () => {
    set({ ui: { ...get().ui, isGeneratingRender: true } })
    
    // Simulate API call for 3D render generation
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const mockRenderUrl = '/mock-render.jpg'
    const mockMaterialList = [
      { item: 'Fire bricks', quantity: 50, price: 150 },
      { item: 'Steel ring insert', quantity: 1, price: 200 },
      { item: 'Natural stone veneer', quantity: '20 sq ft', price: 300 },
      { item: 'High-temp mortar', quantity: '2 bags', price: 80 },
      { item: 'Gravel base', quantity: '1 cubic yard', price: 45 },
    ]
    
    set({
      currentDesign: {
        ...get().currentDesign,
        renderUrl: mockRenderUrl,
        materialList: mockMaterialList,
      },
      ui: {
        ...get().ui,
        isGeneratingRender: false,
        currentStep: 'render',
      },
    })
  },
  
  resetDesign: () => set({
    currentDesign: {
      designId: null,
      firePitShape: 'circular',
      style: 'modern',
      materials: { base: 'stone', ring: 'steel', accent: 'none' },
      budget: 1500,
      renderUrl: null,
      materialList: [],
      installationGuide: null,
    },
    ui: {
      ...get().ui,
      currentStep: 'upload',
    },
  }),
}))

export default useDesignStore