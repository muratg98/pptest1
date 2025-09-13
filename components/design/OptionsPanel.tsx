import { Button } from '@/components/ui/button';

interface OptionsPanelProps {
  frameThickness: string;
  setFrameThickness: (thickness: string) => void;
  edgeDesign: string;
  setEdgeDesign: (design: string) => void;
}

export const OptionsPanel = ({
  frameThickness,
  setFrameThickness,
  edgeDesign,
  setEdgeDesign
}: OptionsPanelProps) => {
  const thicknessOptions = ['2cm', '4cm'];
  const edgeOptions = [
    { value: 'stretched', label: 'Stretched' },
    { value: 'black', label: 'Black Edge' },
    { value: 'white', label: 'White Edge' }
  ];

  return (
    <div className="space-y-6">
      {/* Frame Thickness */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-foreground">Frame Thickness</h3>
        <div className="grid grid-cols-2 gap-2">
          {thicknessOptions.map((thickness) => (
            <Button
              key={thickness}
              variant={frameThickness === thickness ? 'default' : 'outline'}
              className="h-12"
              onClick={() => setFrameThickness(thickness)}
            >
              {thickness}
            </Button>
          ))}
        </div>
      </div>

      {/* Edge Design */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-foreground">Edge Design</h3>
        <div className="space-y-2">
          {edgeOptions.map(({ value, label }) => (
            <Button
              key={value}
              variant={edgeDesign === value ? 'default' : 'outline'}
              className="w-full h-12 justify-start"
              onClick={() => setEdgeDesign(value)}
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-6 h-6 rounded border-2 border-gray-300"
                  style={{
                    backgroundColor: value === 'black' ? '#000' : value === 'white' ? '#fff' : 'transparent',
                    backgroundImage: value === 'stretched' ? 'linear-gradient(45deg, #3b82f6, #8b5cf6)' : 'none'
                  }}
                />
                {label}
              </div>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};